import { AfterViewInit, Component } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(SplitText, ScrollTrigger);

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements AfterViewInit {
  ngAfterViewInit(): void {
    const splitText = new SplitText('.about-title', { type: 'words' });
    const scrollTimeline = gsap
      .timeline({
        scrollTrigger: {
          trigger: '.about-conatiner',
          start: 'top center',
        },
      })
      .from(splitText.words, {
        opacity: 0,
        yPercent: 100,
        duration: 1,
        stagger: 0.05,
      })
      .from(
        '.top-grid div , .bottom-grid div',
        {
          opacity: 0,
          duration: 1,
          stagger: 0.04,
          ease: 'power1.inOut',
        },
        '-=0.5'
      );
  }
}
