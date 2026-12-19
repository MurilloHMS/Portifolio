import { DOCUMENT } from '@angular/common';
import { Component, Inject, NgZone, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { HeaderComponent } from "./shared/header/header.component";
import { ScrollToTopComponent } from "./components/scroll-to-top/scroll-to-top.component";
import { WhatsappComponent } from "./components/whatsapp/whatsapp.component";
import { prefersReducedMotion } from './shared/motion/motion';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, ScrollToTopComponent, WhatsappComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'MurilloHMS';

  private navigation?: Subscription;
  private ticking = false;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private router: Router,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll);
      this.document.addEventListener('pointerdown', this.onPress);
    });

    this.navigation = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.placeScreen());
  }

  /** After each navigation: go to the section in the address (`/#projects`) or to the top. */
  private placeScreen(): void {
    const fragment = this.router.parseUrl(this.router.url).fragment;
    setTimeout(() => {
      const section = fragment ? this.document.getElementById(fragment) : null;
      if (section) {
        section.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      this.updateProgress();
    });
  }

  private onScroll = (): void => {
    if (this.ticking) {
      return;
    }
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      this.updateProgress();
    });
  };

  /** The bar at the top: how much of the page was read, from 0 to 1, in `--scroll`. */
  private updateProgress(): void {
    const root = this.document.documentElement;
    const max = root.scrollHeight - window.innerHeight;
    root.style.setProperty('--scroll', max > 0 ? (window.scrollY / max).toFixed(4) : '0');
  }

  /** Every `.btn` answers the press with a ripple that starts under the pointer. */
  private onPress = (event: PointerEvent): void => {
    const button = (event.target as HTMLElement | null)?.closest<HTMLElement>('.btn');
    if (!button || prefersReducedMotion()) {
      return;
    }
    const box = button.getBoundingClientRect();
    const drop = this.document.createElement('span');
    drop.className = 'ripple';
    drop.style.left = event.clientX - box.left + 'px';
    drop.style.top = event.clientY - box.top + 'px';
    button.append(drop);
    drop.addEventListener('animationend', () => drop.remove());
  };

  ngOnDestroy(): void {
    this.navigation?.unsubscribe();
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    this.document.removeEventListener('pointerdown', this.onPress);
  }
}
