import {Component} from '@angular/core';
import {HomeSubMenu} from '../../home-sub-menu/home-sub-menu';
import {SubMenu} from '../sub-menu/sub-menu';

@Component({
  imports: [
    HomeSubMenu,
    SubMenu
  ],
  selector: 'app-latin-vulgate',
  templateUrl: './latin-vulgate.html',
  styleUrl: '../key-versions.scss',
})
export class LatinVulgate {
}
