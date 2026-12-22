import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-theology-sub-menu',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './theology-sub-menu.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../theology.scss',
})
export class TheologySubMenu {

}
