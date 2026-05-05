import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [PageHeaderComponent],
  templateUrl: './contact-page.component.html',
  styleUrl: './contact-page.component.css',
})
export class ContactPageComponent {
  contacts = [
    {
      icon: 'fa-solid fa-envelope',
      title: 'Soporte técnico',
      desc: '¿Tienes un problema con la plataforma? Escríbenos y te ayudamos.',
      action: 'Enviar mensaje',
      href: 'mailto:support@talos.labs',
    },
    {
      icon: 'fa-solid fa-file-contract',
      title: 'Informe oficial',
      desc: '¿Necesitas un informe para uso legal o institucional? Podemos ayudarte.',
      action: 'Solicitar informe',
      href: 'mailto:legal@talos.labs',
    },
    {
      icon: 'fa-solid fa-users',
      title: 'Comunidad',
      desc: 'Únete a nuestra comunidad de usuarios y comparte experiencias.',
      action: 'Unirse',
      href: '#',
    },
  ];
}
