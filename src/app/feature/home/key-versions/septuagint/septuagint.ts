import {Component} from '@angular/core';
import {HomeSubMenu} from "../../home-sub-menu/home-sub-menu";
import {SubMenu} from '../sub-menu/sub-menu';

@Component({
  imports: [
    HomeSubMenu,
    SubMenu
  ],
  selector: 'app-septuagint',
  templateUrl: './septuagint.html',
  styleUrl: '../key-versions.scss',
})
export class Septuagint {
}
