import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  selector: 'app-right-sub-menu',
  templateUrl: './right-sub-menu.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './right-sub-menu.scss',
})
export class RightSubMenu {
}
