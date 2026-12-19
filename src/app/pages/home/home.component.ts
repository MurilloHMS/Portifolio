import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FEATURED_PROJECTS, Project } from '../../data/projects';
import { CountUpDirective } from '../../shared/motion/count-up.directive';
import { hasFinePointer, prefersReducedMotion } from '../../shared/motion/motion';
import { RevealDirective } from '../../shared/motion/reveal.directive';
import { TiltDirective } from '../../shared/motion/tilt.directive';

interface Technology {
  name: string;
  icon: string;
}
interface Stat {
  value: number;
  suffix: string;
  label: string;
}
interface Experience {
  company: string;
  position: string;
  period: string;
  logo: string;
  achievements: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealDirective, CountUpDirective, TiltDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('hero') hero!: ElementRef<HTMLElement>;
  @ViewChild('photo') photo!: ElementRef<HTMLElement>;
  @ViewChild('timeline') timeline!: ElementRef<HTMLElement>;

  stats: Stat[] = [
    { value: 93, suffix: '%', label: 'Redução em tempo de relatórios' },
    { value: 5, suffix: '+', label: 'Anos de experiência' },
    { value: 15, suffix: '+', label: 'Projetos entregues' },
  ];
  technologies: Technology[] = [
    { name: 'Java', icon: 'assets/images/java.png' },
    { name: 'Spring Boot', icon: 'assets/images/Spring_Boot.png' },
    { name: 'C#', icon: 'assets/images/c-sharp.png' },
    { name: '.NET', icon: 'assets/images/dotnet.png' },
    { name: 'Blazor', icon: 'assets/images/blazor.png' },
    { name: 'VBA', icon: 'assets/images/vba.png' },
    { name: 'Angular', icon: 'assets/images/angular.png' },
    { name: 'HTML5', icon: 'assets/images/html.png' },
    { name: 'CSS3', icon: 'assets/images/css.png' },
    { name: 'Python', icon: 'assets/images/python.png' },
  ];
  featuredProjects: Project[] = FEATURED_PROJECTS;
  experiences: Experience[] = [
    {
      company: 'Proauto Kimium',
      position: 'Programador Pleno',
      period: 'Jul 2024 - Atual',
      logo: 'assets/images/Logo Proauto.png',
      achievements: [
        'Desenvolvimento da API do KimiumHub, a plataforma da Proauto Kimium, em Java e Spring Boot com PostgreSQL.',
        'Desenvolvimento do site e das telas do sistema em Angular.',
        'Integração com o ERP Sankhya.',
        'Desenvolvimento do ERP para os distribuidores, com Spring Boot e Angular.',
        'Responsável por reduzir em 93% o tempo para emitir e entregar relatórios financeiros, sendo realizados em planilhas 100% automatizadas com VBA.',
      ],
    },
    {
      company: 'ArtSystem Software',
      position: 'Analista de Suporte',
      period: 'Jun 2023 - Mai 2024',
      logo: 'assets/images/artsystem.jpg',
      achievements: [
        'Resolução de problemas técnicos para usuários via chamados.',
        'Garantia da eficiência operacional do sistema.',
        'Correção de problemas fiscais utilizando SQL',
        'Planejamento, implementação e configuração de servidores Windows Terminal Server (WTS) e Sql Server, garantindo estabilidade e desempenho.',
        'Instalação de Pontos de venda (PDVs) e correção de cupons fiscais em Sistemas autenticadores e transmissores (Sat), assegurando precisão e integridade dos registros fiscais',
        'Criação de soluções em C# para suporte remoto, facilitando a conexão em servidores remotos.',
        'Automação do processo de instalação do sistema, aumentando a eficiência e reduzindo o tempo de implementação.'
      ],
    },
    {
      company: 'Casas da Mamãe',
      position: 'Programador Jr',
      period: 'Nov 2020 - Abr 2023',
      logo: 'assets/images/casasdamamae.png',
      achievements: [
        'Liderança no projeto e implantação de um sistema para calcular impostos e valores finais dos produtos em Python',
        'Automação eficaz para análise de notas fiscais e gestão de impostos, resultando em melhorias na eficiência operacional',
        'Gerenciamento bem sucedido do cadastro de produtos nas filiais',
        'Liderança no processo de emissão de notas fiscais de transporte entre filiais e clientes. Assegurando a conformidade com as regulamentações fiscais e estabelecimento de fluxo de trabalho eficiente'
      ],
    },
  ];

  private ticking = false;

  constructor(private zone: NgZone) {}

  ngAfterViewInit(): void {
    this.zone.runOutsideAngular(() => {
      this.hero.nativeElement.addEventListener('pointermove', this.onHeroMove);
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll);
    });
    this.fillTimeline();
  }

  /** The blue light follows the mouse and the photo moves a little the other way. */
  private onHeroMove = (event: PointerEvent): void => {
    if (!hasFinePointer() || prefersReducedMotion()) {
      return;
    }
    const hero = this.hero.nativeElement;
    const photo = this.photo.nativeElement;
    const box = hero.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    hero.style.setProperty('--mx', x + 'px');
    hero.style.setProperty('--my', y + 'px');
    photo.style.setProperty('--px', (x / box.width - 0.5) * -14 + 'px');
    photo.style.setProperty('--py', (y / box.height - 0.5) * -14 + 'px');
  };

  private onScroll = (): void => {
    if (this.ticking) {
      return;
    }
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      this.fillTimeline();
    });
  };

  /**
   * The timeline's line fills as the page scrolls: `--p` goes from 0 to 1.
   * 0 = the top of the timeline is 70% down the screen; 1 = its end got there.
   */
  private fillTimeline(): void {
    const timeline = this.timeline.nativeElement;
    const box = timeline.getBoundingClientRect();
    const filled = (window.innerHeight * 0.7 - box.top) / box.height;
    timeline.style.setProperty('--p', Math.max(0, Math.min(1, filled)).toFixed(4));
  }

  ngOnDestroy(): void {
    this.hero.nativeElement.removeEventListener('pointermove', this.onHeroMove);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
  }
}
