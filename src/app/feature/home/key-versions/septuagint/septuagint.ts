import {Component} from '@angular/core';
import {HomeSubMenu} from "../../home-sub-menu/home-sub-menu";
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  imports: [
    HomeSubMenu,
    RightSubMenu
  ],
  selector: 'app-septuagint',
  templateUrl: './septuagint.html',
  styleUrl: '../key-versions.scss',
})
export class Septuagint extends BasePageWithSubtitle {
    override pageSubtitle = "Septuagint";
}
