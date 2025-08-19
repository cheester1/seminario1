import { Component } from '@angular/core';
import { DealSectionComponent } from './deal-section/deal-section.component';
import { NavbarComponent } from './navbar/navbar.component';
import { MainBannerComponent } from './main-banner/main-banner.component';
import { BuySectionComponent } from './buy-section/buy-section.component';
import { FooterComponent } from './footer/footer.component';
import { IntroSectionComponent } from './intro-section/intro-section.component';
import { EnergySectionComponent } from './energy-section/energy-section.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [
    DealSectionComponent,
    NavbarComponent, 
    MainBannerComponent, 
    BuySectionComponent,
    FooterComponent,
    IntroSectionComponent,
    EnergySectionComponent
    
  ],
  standalone: true
})
export class AppComponent {}