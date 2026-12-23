import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
  selector: 'app-right-sub-menu',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './right-sub-menu.html',
  styleUrl: './right-sub-menu.scss',
})
export class RightSubMenu {

}
