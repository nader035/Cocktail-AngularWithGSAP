import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  navLinks = [
    {
      id: 'cocktails',
      title: 'Cocktails',
      path: '/cocktails',
    },
    {
      id: 'about',
      title: 'About Us',
      path: '/about',
    },
    {
      id: 'work',
      title: 'The Art',
      path: '/work',
    },
    {
      id: 'contact',
      title: 'Contact',
      path: '/contact',
    },
  ];
  ngOnInit(): void {
    gsap.registerPlugin(ScrollTrigger);
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: () => `${document.querySelector('nav')?.offsetHeight}px top`,
        toggleActions: 'play none none reverse',
      },
    });
    navTween.fromTo(
      'nav',
      {
        backgroundColor: '#00000000',
      },
      {
        backgroundColor: '#00000050',
        backgroundFilter: 'blur(10px)',
        duration: 1,
        ease: 'power1.inOut',
      }
    );
  }
  scrollToSection(event: Event, sectionId: string) {
    event.preventDefault();
    const element = document.getElementById(sectionId);
    console.log(element);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      console.warn(`Element with id '${sectionId}' not found.`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
