import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule, BreadcrumbComponent],
  templateUrl: './contacto.component.html',
})
export class ContactoComponent {
  form = {
    nombre: '',
    email: '',
    telefono: '',
    asunto: 'matricula',
    mensaje: '',
  };

  enviado = signal(false);

  onSubmit() {
    this.enviado.set(true);
    this.form = { nombre: '', email: '', telefono: '', asunto: 'matricula', mensaje: '' };
    setTimeout(() => this.enviado.set(false), 5000);
  }
}
