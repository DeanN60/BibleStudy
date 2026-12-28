import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive} from "@angular/router";

@Component({
  imports: [
    RouterLinkActive,
    RouterLink
  ],
  selector: 'app-right-sub-menu',
  styleUrl: './right-sub-menu.scss',
  templateUrl: './right-sub-menu.html',
})
export class RightSubMenu {
}
