import { Link } from "@/types";
import { hayCertificaciones } from "@/data/certificaciones";

const links: Link[] = [
  {
    title: 'Inicio',
    href: '/',
    thumbnail: '/assets/nav-link-previews/landing.png'
  },
  {
    title: 'Soluciones',
    href: '/#soluciones',
    thumbnail: '/assets/nav-link-previews/soluciones.png'
  },
  {
    title: 'Casos',
    href: '/#casos',
    thumbnail: '/assets/nav-link-previews/casos.png'
  },
  {
    title: 'Stack',
    href: '/#stack',
    thumbnail: '/assets/nav-link-previews/stack.png'
  },
  // Solo si la sección se muestra (resumen de AppExchange o lista confirmada).
  ...(hayCertificaciones()
    ? [{ title: 'Certificaciones', href: '/#certificaciones', thumbnail: '/assets/nav-link-previews/certificaciones.png' }]
    : []),
  {
    title: 'Cómo trabajamos',
    href: '/#proceso',
    thumbnail: '/assets/nav-link-previews/proceso.png'
  },
  // {
  //   title: 'Testimonials',
  //   href: '/testimonials',
  //   thumbnail: '/assets/nav-link-previews/testimonials.png'
  // },
  {
    title: 'Blog',
    href: '/blog',
    thumbnail: '/assets/nav-link-previews/blog.png',
  },
  {
    title: 'Contacto',
    href: '/#contact',
    thumbnail: '/assets/nav-link-previews/contact.png'
  },
  {
    title: 'Historia',
    href: 'https://nahuretes.github.io/CV/',
    thumbnail: '/assets/nav-link-previews/about.png',
    target: '_blank'
  }
];

export { links };
