import { Component, ChangeDetectionStrategy } from '@angular/core';
import {JesusSubMenu} from '../../jesus-sub-menu/jesus-sub-menu';
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  selector: 'app-teaching',
  imports: [
    JesusSubMenu,
    RightSubMenu
  ],
  templateUrl: './teaching.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../ministry.scss',
})
export class Teaching extends BasePageWithSubtitle {
    override pageSubtitle = "Teaching";

}
