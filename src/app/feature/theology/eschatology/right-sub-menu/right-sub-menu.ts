import {Component, input, ChangeDetectionStrategy} from '@angular/core';
import {ClickOpen} from '@core/directive/click-open';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-right-sub-menu',
  imports: [
    ClickOpen,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './right-sub-menu.html',
  styleUrl: '../eschatology.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true
})
export class RightSubMenu {
  showViews = input<boolean>(false);
  showRapture = input<boolean>(false);
  showSecondComing = input<boolean>(false);
}
