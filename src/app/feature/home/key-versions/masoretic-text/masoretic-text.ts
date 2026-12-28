import { Component } from '@angular/core';
import {HomeSubMenu} from '../../home-sub-menu/home-sub-menu';
import {SubMenu} from '../sub-menu/sub-menu';

@Component({
  imports: [
    HomeSubMenu,
    SubMenu
  ],
  selector: 'app-masoretic-text',
  templateUrl: './masoretic-text.html',
  styleUrl: '../key-versions.scss',
})
export class MasoreticText {
}
