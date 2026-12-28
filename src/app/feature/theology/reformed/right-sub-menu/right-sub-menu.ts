import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-right-sub-menu',
  imports: [
    RouterLinkActive,
    RouterLink
  ],
  styleUrl: './right-sub-menu.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './right-sub-menu.html',
})
export class RightSubMenu {
}
