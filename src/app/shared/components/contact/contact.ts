import { AfterViewInit, Component } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(SplitText, ScrollTrigger);

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements AfterViewInit {
  openingHours = [
    { day: 'Mon–Thu', time: '11:00am – 12am' },
    { day: 'Fri', time: '11:00am – 2am' },
    { day: 'Sat', time: '9:00am – 2am' },
    { day: 'Sun', time: '9:00am – 1am' },
  ];

  socials = [
    {
      name: 'Instagram',
      icon: '/images/insta.png',
      url: '#',
    },
    {
      name: 'X (Twitter)',
      icon: '/images/x.png',
      url: '#',
    },
    {
      name: 'Facebook',
      icon: '/images/fb.png',
      url: '#',
    },
  ];

  ngAfterViewInit(): void {
    const split = new SplitText('#contact h2', { type: 'words' });
    const tl = gsap
      .timeline({
        scrollTrigger: {
          trigger: '#contact',
          start: 'top center',
        },
        ease: 'power1.InOut',
      })
      .from(split.words, {
        opacity: 0,
        yPercent: 100,
        stagger: 0.02,
      })
      .from('#contact p , #contact h3', {
        opacity: 0,
        yPercent: 100,
        stagger: 0.02,
      })
      .to('#f-right-leaf', {
        y: '-50',
        duration: 1,
        ease: 'power1.inOut',
      })
      .to(
        '#f-left-leaf',
        {
          y: '-50',
          duration: 1,
          ease: 'power1.inOut',
        },
        '<'
      );
  }
}
