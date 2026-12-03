import { Link } from "@/types";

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
