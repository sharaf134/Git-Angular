import { Component, signal, ViewEncapsulation } from '@angular/core';

import { Navbar } from "./shared/navbar/navbar";
import { MaterialModule } from './meterial/meterial-module';
import { HeroSection } from "./features/hero-section/hero-section";
import { ServicesSection } from "./features/services-section/services-section";



@Component({
  selector: 'app-root',
  imports: [MaterialModule, Navbar, HeroSection, ServicesSection],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('homework_app');
}
