import { Component } from '@angular/core';
import {HomeSubMenu} from '../../home-sub-menu/home-sub-menu';
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  imports: [
    HomeSubMenu,
    RightSubMenu
  ],
  selector: 'app-masoretic-text',
  templateUrl: './masoretic-text.html',
  styleUrl: '../key-versions.scss',
})
export class MasoreticText extends BasePageWithSubtitle {
    override pageSubtitle = "Masoretic Text";
}
