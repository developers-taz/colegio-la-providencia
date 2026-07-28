import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div [class]="'mb-12 ' + (centered ? 'text-center' : '')">
      @if (eyebrow) {
        <p class="eyebrow mb-3">{{ eyebrow }}</p>
      }
      <span class="gold-rule" [style]="centered ? 'margin-left:auto; margin-right:auto;' : ''"></span>
      <h2 class="heading-section" style="font-size: clamp(1.7rem, 3vw, 2.4rem);">
        {{ title }}
      </h2>
      @if (subtitle) {
        <p class="mt-4 max-w-2xl" [class]="centered ? 'mx-auto' : ''"
           style="font-size:1rem; color:var(--clr-stone-600); line-height:1.75;">
          {{ subtitle }}
        </p>
      }
    </div>
  `,
})
export class SectionHeaderComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() subtitle = '';
  @Input() centered = false;
}
