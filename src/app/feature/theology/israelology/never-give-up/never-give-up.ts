import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {TheologySubMenu} from '../../theology-sub-menu/theology-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Book} from '@core/book/book';
import {deut_31_6} from '@books/Deuteronomy/deut_31';
import {hos_11_8_9} from '@books/Hosea/hos_11';
import {jer_31_3} from '@books/Jeremiah/jer_31';
import {isaiah_54_10} from '@books/Isaiah/isaiah_54';
import {rom_6_1_14} from '@books/Romans/rom_6';
import {iJohn_1_8_10} from '@books/I John/iJohn_1';
import {isaiah_53_6} from '@books/Isaiah/isaiah_53';

@Component({
  selector: 'app-never-give-up',
  imports: [
    RightSubMenu,
    TheologySubMenu,
    Book
  ],
  templateUrl: './never-give-up.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../israelology.scss',
})
export class NeverGiveUp extends BasePageWithSubtitle {
  override pageSubtitle = "Israelology - Never Give Up on Israel";

  protected readonly deut_31_6 = deut_31_6;
  protected readonly hos_11_8_9 = hos_11_8_9;
  protected readonly jer_31_3 = jer_31_3;
  protected readonly isaiah_54_10 = isaiah_54_10;
  protected readonly rom_6_1_14 = rom_6_1_14;
  protected readonly iJohn_1_8_10 = iJohn_1_8_10;
  protected readonly isaiah_53_6 = isaiah_53_6;
}
