import { CommonModule } from '@angular/common';
import { Component, ElementRef, HostListener, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FEATURED_PROJECTS, Project } from '../../data/projects';
import { RevealDirective } from '../../shared/motion/reveal.directive';

@Component({
  selector: 'app-apresentacao-projetos',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective],
  templateUrl: './apresentacao-projetos.component.html',
  styleUrl: './apresentacao-projetos.component.scss'
})
export class ApresentacaoProjetosComponent implements OnInit, OnDestroy {
  @Input() title: string = '';
  @Input() about: string = '';
  @Input() purpose: string = '';
  @Input() problemsSolved: string = '';
  @Input() images: string[] = [];
  @Input() technologies: string[] = [];
  @Input() liveUrl?: string;
  @Input() githubUrl?: string;

  @ViewChild('closeButton') set closeButton(button: ElementRef<HTMLButtonElement> | undefined) {
    button?.nativeElement.focus();
  }

  selectedIndex = 0;
  isImageModalOpen: boolean = false;
  /** The project after this one on the home page; after the last comes the first. */
  nextProject?: Project;

  private opener?: HTMLElement;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.validateInputs();

    const path = this.router.url.split(/[?#]/)[0];
    const index = FEATURED_PROJECTS.findIndex((project) => project.link === path);
    if (index >= 0) {
      this.nextProject = FEATURED_PROJECTS[(index + 1) % FEATURED_PROJECTS.length];
    }
  }

  private validateInputs(): void {
    if (!this.title) {
      console.warn('ApresentacaoProjetosComponent: title is required');
    }
  }

  /** The first image opens the screen, inside the window frame. */
  get coverImage(): string | undefined {
    return this.images[0];
  }

  /** Text on the frame's bar: the site's address when there is one, else the project's name. */
  get frameLabel(): string {
    if (!this.liveUrl) {
      return this.title;
    }
    try {
      return new URL(this.liveUrl).host;
    } catch {
      return this.liveUrl;
    }
  }

  get selectedImage(): string {
    return this.images[this.selectedIndex];
  }

  openImageModal(index: number, event?: Event): void {
    this.opener = event?.currentTarget as HTMLElement | undefined;
    this.selectedIndex = index;
    this.isImageModalOpen = true;
    document.body.style.overflow = 'hidden';
  }

  /** Goes around: before the first comes the last, after the last comes the first. */
  showImage(index: number): void {
    const total = this.images.length;
    this.selectedIndex = (index + total) % total;
  }

  closeImageModal(): void {
    this.isImageModalOpen = false;
    document.body.style.overflow = '';
    this.opener?.focus();
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.isImageModalOpen) {
      return;
    }
    if (event.key === 'Escape') {
      this.closeImageModal();
    } else if (event.key === 'ArrowLeft') {
      this.showImage(this.selectedIndex - 1);
    } else if (event.key === 'ArrowRight') {
      this.showImage(this.selectedIndex + 1);
    }
  }

  get hasLinks(): boolean {
    return !!(this.liveUrl || this.githubUrl);
  }

  get hasTechnologies(): boolean {
    return this.technologies.length > 0;
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
