import { Component, ChangeDetectionStrategy } from '@angular/core';
import {JesusSubMenu} from '../../jesus-sub-menu/jesus-sub-menu';
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';

@Component({
  selector: 'app-healing',
  imports: [
    JesusSubMenu,
    RightSubMenu
  ],
  templateUrl: './healing.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../ministry.scss',
})
export class Healing extends BasePageWithSubtitle {
    override pageSubtitle = "Healing";

}
