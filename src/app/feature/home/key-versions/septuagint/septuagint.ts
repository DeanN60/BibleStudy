import {Component} from '@angular/core';
import {HomeSubMenu} from "../../home-sub-menu/home-sub-menu";
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';

@Component({
  imports: [
    HomeSubMenu,
    RightSubMenu
  ],
  selector: 'app-septuagint',
  templateUrl: './septuagint.html',
  styleUrl: '../key-versions.scss',
})
export class Septuagint {
}
