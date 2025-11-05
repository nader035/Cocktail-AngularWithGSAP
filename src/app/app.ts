import { Component, signal } from '@angular/core';
import { Navbar } from "./shared/components/navbar/navbar";
import { Hero } from "./shared/components/hero/hero";
import { Cocktails } from "./shared/components/cocktails/cocktails";
import { About } from "./shared/components/about/about";
import { Art } from "./shared/components/art/art";
import { Menu } from "./shared/components/menu/menu";
import { Contact } from "./shared/components/contact/contact";

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Cocktails, About, Art, Menu, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Cocktail');
}
