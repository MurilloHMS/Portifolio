import { Directive, ElementRef, NgZone, OnDestroy, OnInit } from '@angular/core';
import { hasFinePointer, prefersReducedMotion } from './motion';

/**
 * The card leans toward the mouse and a glare follows it.
 * It only writes CSS variables (--rx, --ry, --gx, --gy); `.project-card` uses them.
 */
@Directive({
  selector: '[appTilt]',
  standalone: true,
})
export class TiltDirective implements OnInit, OnDestroy {
  private readonly maxDegrees = 7;

  constructor(private el: ElementRef<HTMLElement>, private zone: NgZone) {}

  ngOnInit(): void {
    const host = this.el.nativeElement;
    this.zone.runOutsideAngular(() => {
      host.addEventListener('pointermove', this.onMove);
      host.addEventListener('pointerleave', this.onLeave);
    });
  }

  private onMove = (event: PointerEvent): void => {
    if (!hasFinePointer() || prefersReducedMotion()) {
      return;
    }
    const host = this.el.nativeElement;
    const box = host.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    host.style.setProperty('--ry', ((x - 0.5) * this.maxDegrees).toFixed(2) + 'deg');
    host.style.setProperty('--rx', ((0.5 - y) * this.maxDegrees).toFixed(2) + 'deg');
    host.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
    host.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
  };

  private onLeave = (): void => {
    const host = this.el.nativeElement;
    host.style.setProperty('--rx', '0deg');
    host.style.setProperty('--ry', '0deg');
  };

  ngOnDestroy(): void {
    const host = this.el.nativeElement;
    host.removeEventListener('pointermove', this.onMove);
    host.removeEventListener('pointerleave', this.onLeave);
  }
}
