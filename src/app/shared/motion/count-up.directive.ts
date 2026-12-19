import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit } from '@angular/core';
import { prefersReducedMotion } from './motion';

/** Counts from 0 up to the number: `<span [appCountUp]="93" countSuffix="%">`. */
@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUpDirective implements OnInit, OnDestroy {
  @Input('appCountUp') target = 0;
  @Input() countSuffix = '';
  /** Wait before counting, so it starts when the number is on the screen. */
  @Input() countDelay = 550;

  private timer?: ReturnType<typeof setTimeout>;
  private frame?: number;

  constructor(private el: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngOnInit(): void {
    const host = this.el.nativeElement;
    if (prefersReducedMotion()) {
      host.textContent = this.target + this.countSuffix;
      return;
    }

    host.textContent = '0' + this.countSuffix;
    this.zone.runOutsideAngular(() => {
      this.timer = setTimeout(() => this.count(host), this.countDelay);
    });
  }

  private count(host: HTMLElement): void {
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      host.textContent = Math.round(this.target * eased) + this.countSuffix;
      if (t < 1) {
        this.frame = requestAnimationFrame(tick);
      }
    };
    this.frame = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    if (this.frame !== undefined) {
      cancelAnimationFrame(this.frame);
    }
  }
}
