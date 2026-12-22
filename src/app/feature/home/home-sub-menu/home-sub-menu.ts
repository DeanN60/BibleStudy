import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-home-sub-menu',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './home-sub-menu.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../home.scss',
})
export class HomeSubMenu {
}
