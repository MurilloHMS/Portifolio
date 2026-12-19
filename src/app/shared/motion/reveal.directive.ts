import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';

/**
 * Shows the element the first time it enters the screen.
 * The look of each variant lives in `style/_motion.scss` (`[data-reveal]`).
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  /** '' rises, 'pop' grows, 'left' slides in from the right. */
  @Input('appReveal') variant: '' | 'pop' | 'left' = '';
  /** Position inside a group: each one arrives 70 ms after the previous. */
  @Input() revealIndex = 0;

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngOnInit(): void {
    const host = this.el.nativeElement;
    host.setAttribute('data-reveal', this.variant);
    host.style.setProperty('--i', String(Math.min(this.revealIndex, 9)));

    if (typeof IntersectionObserver === 'undefined') {
      host.classList.add('is-in');
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            host.classList.add('is-in');
            this.observer?.disconnect();
          }
        },
        { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
      );
      this.observer.observe(host);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
