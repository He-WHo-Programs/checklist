import type { GalleryCategory, GalleryProject } from '../types'
import { approvedRemodelingAssets } from '../assets/approved-remodeling-assets'

export const galleryCategories: GalleryCategory[] = ['all', 'kitchens', 'bathrooms', 'flooring', 'exteriors']

export const galleryProjects: GalleryProject[] = [
  {
    category: 'kitchens',
    title: { es: 'Actualizacion de cocina familiar', en: 'Family kitchen refresh' },
    location: 'Georgia',
    description: {
      es: 'Gabinetes, pintura, detalles de carpinteria y preparacion para nuevos acabados.',
      en: 'Cabinets, paint, carpentry details, and preparation for new finishes.',
    },
    beforeImage: approvedRemodelingAssets.kitchenBefore,
    afterImage: approvedRemodelingAssets.kitchenAfter,
  },
  {
    category: 'bathrooms',
    title: { es: 'Bano con vanity y pintura', en: 'Bathroom with vanity and paint' },
    location: 'Georgia',
    description: {
      es: 'Mejoras funcionales, terminaciones limpias y ajustes finales para uso diario.',
      en: 'Functional improvements, clean finishes, and final adjustments for daily use.',
    },
    beforeImage: approvedRemodelingAssets.bathBefore,
    afterImage: approvedRemodelingAssets.bathAfter,
  },
  {
    category: 'flooring',
    title: { es: 'Instalacion de piso interior', en: 'Interior flooring installation' },
    location: 'Georgia',
    description: {
      es: 'Preparacion de superficie, instalacion y terminaciones para una transicion uniforme.',
      en: 'Surface preparation, installation, and finishing for a consistent transition.',
    },
    beforeImage: approvedRemodelingAssets.floorBefore,
    afterImage: approvedRemodelingAssets.floorAfter,
  },
  {
    category: 'exteriors',
    title: { es: 'Puerta exterior y trim', en: 'Exterior door and trim' },
    location: 'Georgia',
    description: {
      es: 'Reparacion exterior con enfoque en durabilidad, sellado y apariencia final.',
      en: 'Exterior repair focused on durability, sealing, and final appearance.',
    },
    beforeImage: approvedRemodelingAssets.exteriorBefore,
    afterImage: approvedRemodelingAssets.exteriorAfter,
  },
  {
    category: 'kitchens',
    title: { es: 'Detalles finales de remodelacion', en: 'Final remodeling details' },
    location: 'Georgia',
    description: {
      es: 'Ajustes de carpinteria, retoques y preparacion para entregar el espacio listo.',
      en: 'Carpentry adjustments, touch-ups, and preparation to leave the space ready.',
    },
    beforeImage: approvedRemodelingAssets.kitchenBefore,
    afterImage: approvedRemodelingAssets.kitchenAfter,
  },
  {
    category: 'bathrooms',
    title: { es: 'Renovacion compacta de bano', en: 'Compact bathroom update' },
    location: 'Georgia',
    description: {
      es: 'Cambios puntuales para mejorar el aspecto y resolver reparaciones pendientes.',
      en: 'Focused updates to improve appearance and resolve pending repairs.',
    },
    beforeImage: approvedRemodelingAssets.bathBefore,
    afterImage: approvedRemodelingAssets.bathAfter,
  },
]
