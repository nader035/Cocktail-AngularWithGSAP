import { AfterViewInit, Component, computed, effect, signal } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu implements AfterViewInit {
  currentIndex = signal(0);

  allCocktails = [
    {
      id: 1,
      name: 'Classic Mojito',
      image: '/images/drink1.png',
      title: 'Simple Ingredients, Bold Flavor',
      description:
        'Made with tequila, lime juice, and orange liqueur, the Margarita is easy to make and full of character. Add a salted rim for the perfect drink on summer nights.',
    },
    {
      id: 2,
      name: 'Raspberry Mojito',
      image: '/images/drink2.png',
      title: 'A Zesty Classic That Never Fails',
      description:
        'The Margarita is a classic that balances tangy lime, smooth tequila, and a touch of sweetness. Shaken, frozen, or on the rocks—it’s always crisp & refreshing.',
    },
    {
      id: 3,
      name: 'Violet Breeze',
      image: '/images/drink3.png',
      title: 'Simple Ingredients, Bold Flavor',
      description:
        'Made with tequila, lime juice, and orange liqueur, the Margarita is easy to make and full of character. Add a salted rim for the perfect drink on summer nights.',
    },
    {
      id: 4,
      name: 'Curacao Mojito',
      image: '/images/drink4.png',
      title: 'Crafted With Care, Poured With Love',
      description:
        "Each cocktail is made with fresh ingredients and a passion for perfecting every pour, whether you're celebrating or simply relaxing.",
    },
  ];
  constructor() {
    effect(() => {
      const image = this.currentCocktail().image;
      setTimeout(() => {
        gsap.fromTo(
          '.cocktail img',
          {
            opacity: 0,
            x: -100,
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power1.inOut',
          }
        );
      }, 1);
      gsap.fromTo(
        '.details h2 , .details p , .recipe .recipe-name',
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power1.inOut',
        }
      );
    });
  }
  ngAfterViewInit(): void {}
  currentCocktail = computed(() => this.allCocktails[this.currentIndex()]);

  prevCocktail = computed(() => {
    const i = this.currentIndex();
    return this.allCocktails[(i - 1 + this.allCocktails.length) % this.allCocktails.length];
  });

  nextCocktail = computed(() => {
    const i = this.currentIndex();
    return this.allCocktails[(i + 1) % this.allCocktails.length];
  });

  goToSlide(index: number) {
    const total = this.allCocktails.length;
    const newIndex = (index + total) % total;
    this.currentIndex.set(newIndex);
  }
}
