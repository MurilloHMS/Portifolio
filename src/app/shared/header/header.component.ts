import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, HostListener, Inject, NgZone, OnDestroy, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  links = [
    { id: 'home', label: 'Início' },
    { id: 'projects', label: 'Projetos' },
    { id: 'experience', label: 'Experiência' },
    { id: 'contact', label: 'Contato' },
  ];

  /** The header gets compact and glassy once the page leaves the top. */
  scrolled = false;
  /** Id of the section on the screen: its menu link stays marked. */
  active = 'home';

  private navigation?: Subscription;
  private spy?: IntersectionObserver;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private router: Router,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.navigation = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => setTimeout(() => this.watchSections()));
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled = window.scrollY > 12;
  }

  /** Marks the menu link of the section crossing the middle of the screen. */
  private watchSections(): void {
    this.spy?.disconnect();

    if (this.router.url.startsWith('/projetos')) {
      this.active = 'projects';
      return;
    }
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.spy = new IntersectionObserver(
      (entries) => {
        const onScreen = entries.find((entry) => entry.isIntersecting);
        if (onScreen) {
          this.zone.run(() => (this.active = onScreen.target.id));
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    this.document.querySelectorAll('section[id]').forEach((section) => this.spy?.observe(section));
  }

  ngOnDestroy(): void {
    this.navigation?.unsubscribe();
    this.spy?.disconnect();
  }
}
