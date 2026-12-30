import { AfterViewInit, Component, OnDestroy } from '@angular/core';
import { HeroSectionComponent } from './features/hero/hero-section.component';
import { AboutSectionComponent } from './features/about/about-section.component';
import { AchievementsSectionComponent } from './features/achievements/achievements-section.component';
import { MixerSectionComponent } from './features/mixer/mixer-section.component';
import { ReleasesSectionComponent } from './features/releases/releases-section.component';
import { ShowsSectionComponent } from './features/shows/shows-section.component';
import { RidersSectionComponent } from './features/riders/riders-section.component';
import { BookingSectionComponent } from './features/booking/booking-section.component';
import { AdminPageComponent } from './features/admin/admin-page.component';

@Component({
  selector: 'app-root', standalone: true,
  imports: [HeroSectionComponent, AboutSectionComponent, AchievementsSectionComponent, MixerSectionComponent, ReleasesSectionComponent, ShowsSectionComponent, RidersSectionComponent, BookingSectionComponent, AdminPageComponent],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly isAdmin = window.location.pathname.startsWith('/admin');
  private legacyScript?: HTMLScriptElement;

  ngAfterViewInit(): void {
    if (this.isAdmin) return;
    this.legacyScript = document.createElement('script');
    this.legacyScript.src = 'assets/legacy-site.js';
    this.legacyScript.defer = true;
    document.body.appendChild(this.legacyScript);
    document.documentElement.setAttribute('data-palette', 'p2');
  }

  ngOnDestroy(): void { this.legacyScript?.remove(); }
}
