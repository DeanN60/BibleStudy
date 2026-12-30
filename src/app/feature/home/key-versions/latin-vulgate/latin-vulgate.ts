import {Component} from '@angular/core';
import {HomeSubMenu} from '../../home-sub-menu/home-sub-menu';
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  imports: [
    HomeSubMenu,
    RightSubMenu
  ],
  selector: 'app-latin-vulgate',
  templateUrl: './latin-vulgate.html',
  styleUrl: '../key-versions.scss',
})
export class LatinVulgate extends BasePageWithSubtitle {
    override pageSubtitle = "Latin Vulgate";
}
