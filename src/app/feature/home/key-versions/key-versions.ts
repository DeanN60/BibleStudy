import { Component } from '@angular/core';
import {HomeSubMenu} from '../home-sub-menu/home-sub-menu';
import {RightSubMenu} from './right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  selector: 'app-key-versions',
  imports: [
    HomeSubMenu,
    RightSubMenu
  ],
  templateUrl: './key-versions.html',
  styleUrl: './key-versions.scss',
})
export class KeyVersions extends BasePageWithSubtitle {
  override pageSubtitle = "Key Versions";
}
