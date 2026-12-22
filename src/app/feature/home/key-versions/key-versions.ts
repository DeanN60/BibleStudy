import { Component } from '@angular/core';
import {HomeSubMenu} from '../home-sub-menu/home-sub-menu';
import {SubMenu} from './sub-menu/sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  selector: 'app-key-versions',
  imports: [
    HomeSubMenu,
    SubMenu
  ],
  templateUrl: './key-versions.html',
  styleUrl: './key-versions.scss',
})
export class KeyVersions extends BasePageWithSubtitle {
  override pageSubtitle = "Key Versions";
}
