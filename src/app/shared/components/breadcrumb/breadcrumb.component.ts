import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [RouterLink],
  template: `
    <nav class="py-3" style="border-bottom: 1px solid var(--clr-stone-200);">
      <div class="max-w-7xl mx-auto px-6">
        <ol class="flex items-center gap-2 list-none m-0 p-0 flex-wrap">
          <li>
            <a routerLink="/"
               class="no-underline transition-colors"
               style="font-size:0.72rem; letter-spacing:0.08em; text-transform:uppercase; color:var(--clr-stone-500);"
               onmouseenter="this.style.color='var(--clr-green-700)';"
               onmouseleave="this.style.color='var(--clr-stone-500)';">
              Inicio
            </a>
          </li>
          @for (item of items; track item.label; let last = $last) {
            <li style="color:var(--clr-stone-300); font-size:0.65rem;">›</li>
            <li>
              @if (item.path && !last) {
                <a [routerLink]="item.path"
                   class="no-underline transition-colors"
                   style="font-size:0.72rem; letter-spacing:0.08em; text-transform:uppercase; color:var(--clr-stone-500);">
                  {{ item.label }}
                </a>
              } @else {
                <span style="font-size:0.72rem; letter-spacing:0.08em; text-transform:uppercase; color:var(--clr-green-800); font-weight:500;">
                  {{ item.label }}
                </span>
              }
            </li>
          }
        </ol>
      </div>
    </nav>
  `,
})
export class BreadcrumbComponent {
  @Input() items: BreadcrumbItem[] = [];
}
