import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

afterEach(() => {
  vi.unstubAllGlobals()
})

beforeEach(() => {
  window.history.pushState({}, '', '/')
  window.scrollTo = vi.fn()
})

describe('App', () => {
  it('renders Spanish content by default and switches to English', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByRole('heading', { name: 'C&F Remodeling Solutions LLC' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Servicios' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Nuestro Compromiso' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Como Trabajamos' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Partnerships' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Todo el estado de Georgia' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Preguntas frecuentes' })).toBeInTheDocument()
    expect(screen.getByText('Ofrecen estimados?')).toBeInTheDocument()
    expect(screen.queryByLabelText(/foto/i)).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByRole('heading', { name: 'Services' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Our Promise' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'How We Work' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'The entire state of Georgia' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Frequently asked questions' })).toBeInTheDocument()
    expect(screen.getByText('Do you offer estimates?')).toBeInTheDocument()
  })


  it('opens the gallery page and filters projects by category', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Ver mas trabajos' }))

    expect(window.location.pathname).toBe('/gallery')
    expect(screen.getByRole('heading', { name: 'Trabajos antes y despues' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Todos los proyectos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Cocinas' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Banos' }))

    expect(screen.getByText('Bano con vanity y pintura')).toBeInTheDocument()
    expect(screen.queryByText('Actualizacion de cocina familiar')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))

    expect(screen.getByRole('heading', { name: 'Before and after work' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Bathrooms' })).toBeInTheDocument()
  })


  it('renders the gallery page directly from the /gallery route', () => {
    window.history.pushState({}, '', '/gallery')
    render(<App />)

    expect(screen.getByRole('heading', { name: 'Trabajos antes y despues' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Volver al inicio' })).toHaveLength(2)
  })

  it('shows validation feedback for missing required form fields', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(screen.getByText('Escribe tu nombre completo.')).toBeInTheDocument()
    expect(screen.getByText('Escribe un telefono valido.')).toBeInTheDocument()
    expect(screen.getByText('Selecciona un tipo de servicio.')).toBeInTheDocument()
    expect(screen.getByText('Describe el proyecto con al menos 10 caracteres.')).toBeInTheDocument()
    expect(screen.getByText('Revisa los campos marcados antes de enviar.')).toBeInTheDocument()
    expect(screen.getByLabelText(/Nombre/)).toHaveAttribute('aria-invalid', 'true')
  })

  it('shows field validation for invalid email and API failures', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false })
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/Nombre/), 'Carlos Flores')
    await user.type(screen.getByLabelText(/Telefono/), '555-123-4567')
    await user.type(screen.getByLabelText(/Email/), 'not-an-email')
    await user.selectOptions(screen.getByLabelText(/Tipo de servicio/), 'Remodelacion de cocinas y banos')
    await user.type(screen.getByLabelText(/Descripcion del proyecto/), 'Necesito remodelar mi cocina con pintura y gabinetes.')
    await user.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(screen.getByText('Escribe un email valido.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()

    await user.clear(screen.getByLabelText(/Email/))
    await user.type(screen.getByLabelText(/Email/), 'client@example.com')
    await user.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(await screen.findByText('No pudimos enviar la solicitud. Tambien puedes llamar o escribirnos directamente.')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledOnce()
  })

  it('submits an estimate request', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByLabelText(/Nombre/), 'Carlos Flores')
    await user.type(screen.getByLabelText(/Telefono/), '555-123-4567')
    await user.selectOptions(screen.getByLabelText(/Tipo de servicio/), 'Remodelacion de cocinas y banos')
    await user.type(screen.getByLabelText(/Descripcion del proyecto/), 'Necesito remodelar mi cocina con pintura y gabinetes.')
    await user.click(screen.getByRole('button', { name: 'Enviar solicitud' }))

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/estimate-requests'),
      expect.objectContaining({ method: 'POST' }),
    )
    expect(await screen.findByText('Solicitud recibida. Te contactaremos pronto.')).toBeInTheDocument()
  })
})
