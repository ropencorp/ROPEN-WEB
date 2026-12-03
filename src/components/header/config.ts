import { Link } from "@/types";

const links: Link[] = [
  {
    title: 'Home',
    href: '/',
    thumbnail: '/assets/nav-link-previews/landing.png'
  },
  {
    title: 'Soluciones',
    href: '/#soluciones',
    thumbnail: '/assets/nav-link-previews/soluciones.png'
  },
  {
    title: 'Projects',
    href: '/#projects',
    thumbnail: '/assets/nav-link-previews/projects.png'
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
    title: 'Contact',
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
