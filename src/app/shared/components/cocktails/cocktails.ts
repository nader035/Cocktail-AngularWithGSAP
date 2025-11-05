import { AfterViewInit, Component } from '@angular/core';
import { cocktailLists, mockTailLists } from '../../../core/constants/constans';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-cocktails',
  imports: [],
  templateUrl: './cocktails.html',
  styleUrl: './cocktails.css',
})
export class Cocktails implements AfterViewInit {
  cocktailList = cocktailLists;
  mockTailLists = mockTailLists;
  ngAfterViewInit(): void {
    const parallaxTimeLine = gsap.timeline({
      scrollTrigger: {
        trigger: '#cocktails',
        start: 'top 30%',
        end: 'bottom 80%',
        scrub: true,
      },
    });
    parallaxTimeLine.from('#left-leaf-cocktail', {
      x: -100,
      y: 100,
    });
    parallaxTimeLine.from('#right-leaf-cocktail', {
      x: 100,
      y: -100,
    });
  }
}
