import { AfterViewInit, Component } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-art',
  imports: [],
  templateUrl: './art.html',
  styleUrl: './art.css',
})
export class Art implements AfterViewInit {
  screenSize: 'mobile' | 'tablet' | 'desktop' = 'desktop';

  constructor() {
    this.updateScreenSize();

    window.addEventListener('resize', () => {
      this.updateScreenSize();
      ScrollTrigger.refresh();
    });
  }
  private updateScreenSize(): void {
    const width = window.innerWidth;
    if (width < 768) this.screenSize = 'mobile';
    else if (width < 1200) this.screenSize = 'tablet';
    else this.screenSize = 'desktop';
  }

  ngAfterViewInit(): void {
    const start = this.screenSize === 'mobile' ? 'top 20%' : 'top top';
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#art',
        start,
        end: 'bottom center',
        scrub: 1.5,
        pin: true,
      },
    });
    tl.to('.will-fade', {
      opacity: 0,
      stagger: 0.2,
      ease: 'power1.inOut',
    })
      .to('.masked-img', {
        scale: 1.3,
        maskPosition: 'center',
        maskSize: '400%',
        duration: 1,
        ease: 'power1.inOut',
      })
      .to('.fade-in', {
        opacity: 1,
        stagger: 0.2,
        ease: 'power1.inOut',
        duration: 1,
      });
  }
}
