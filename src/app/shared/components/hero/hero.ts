import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(SplitText, ScrollTrigger);

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit {
  @ViewChild('video', { static: false }) videoRef!: ElementRef<HTMLVideoElement>;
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
    const heroTitle = new SplitText('.title', {
      type: 'chars, words',
    });
    const heroSubtitle = new SplitText('.subtitle', {
      type: 'lines',
    });
    heroTitle.chars.forEach((char) => char.classList.add('text-gradient'));
    gsap.from(heroTitle.chars, {
      yPercent: 100,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.05,
    });
    gsap.from(heroSubtitle.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.06,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      .to('.right-leaf', {
        y: '200',
      })
      .to(
        '.left-leaf',
        {
          y: '-200',
        },
        '<'
      );

    const video = this.videoRef.nativeElement;
    video.muted = true;
    video.pause();
    video.currentTime = 0;
    let startValue: string;
    let endValue: string;

    switch (this.screenSize) {
      case 'mobile':
        startValue = 'top 50%';
        endValue = '174% top';
        break;

      case 'tablet':
        startValue = 'center 70%';
        endValue = '220% top';
        break;

      default: // desktop
        startValue = 'center 60%';
        endValue = '102.4% top';
        break;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: this.videoRef.nativeElement,
        start: startValue,
        end: endValue,
        scrub: true,
        pin: true,
      },
    });
    video.onloadedmetadata = () => {
      tl.to(video, {
        currentTime: video.duration,
      });
    };
  }
}
