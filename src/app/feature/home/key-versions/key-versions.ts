import { Component } from '@angular/core';
import {HomeSubMenu} from '../home-sub-menu/home-sub-menu';
import {SubMenu} from './sub-menu/sub-menu';

@Component({
  selector: 'app-key-versions',
  imports: [
    HomeSubMenu,
    SubMenu
  ],
  templateUrl: './key-versions.html',
  styleUrl: './key-versions.scss',
})
export class KeyVersions {

}
