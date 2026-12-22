import { Component } from '@angular/core';
import {RouterLink, RouterLinkActive} from "@angular/router";

@Component({
  selector: 'app-key-points-sub-menu',
  imports: [
    RouterLinkActive,
    RouterLink
  ],
  templateUrl: './key-points-sub-menu.html',
  styleUrl: '../key-points.scss',
})
export class KeyPointsSubMenu {

}
