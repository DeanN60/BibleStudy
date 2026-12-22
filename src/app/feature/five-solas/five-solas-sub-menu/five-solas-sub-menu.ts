import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-five-solas-sub-menu',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './five-solas-sub-menu.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../five-solas.scss',
})
export class FiveSolasSubMenu {

}
