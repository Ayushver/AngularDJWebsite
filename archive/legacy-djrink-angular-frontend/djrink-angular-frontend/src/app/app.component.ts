import { AfterViewInit, Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private legacyScript?: HTMLScriptElement;

  ngAfterViewInit(): void {
    // The original prototype's interactive mixer, palette and UI behavior are
    // loaded only after Angular has rendered the converted page markup.
    this.legacyScript = document.createElement('script');
    this.legacyScript.src = 'assets/legacy-site.js';
    this.legacyScript.defer = true;
    document.body.appendChild(this.legacyScript);
    document.documentElement.setAttribute('data-palette', 'p2');
  }

  ngOnDestroy(): void {
    this.legacyScript?.remove();
  }
}
