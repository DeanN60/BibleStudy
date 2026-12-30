import {ChangeDetectionStrategy, Component} from '@angular/core';
import {JesusSubMenu} from '../jesus-sub-menu/jesus-sub-menu';
import {john_1_1_5} from '@books/John/john_1';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Book} from '@core/book/book';
import {matt_6_16_17} from '@books/Matthew/matt_3';
import {mark_1_9_11} from '@books/Mark/mark_1';
import {luke_3_21_22} from '@books/Luke/luke_3';
import {john_10_30} from '@books/John/john_10';
import {john_11_4} from '@books/John/john_11';
import {john_3_16_18} from '@books/John/john_3';
import {matt_26_63_64} from '@books/Matthew/matt_26';
import {mark_14_61_62} from '@books/Mark/mark_14';

@Component({
  selector: 'app-deity',
  imports: [
    JesusSubMenu,
    Book
  ],
  templateUrl: './deity.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../jesus.scss',
})
export class Deity extends BasePageWithSubtitle {
  override pageSubtitle = "Deity";
  protected readonly john_1_1_5 = john_1_1_5;
  protected readonly matt_6_16_17 = matt_6_16_17;
  protected readonly mark_1_9_11 = mark_1_9_11;
  protected readonly luke_3_21_22 = luke_3_21_22;
  protected readonly john_10_30 = john_10_30;
  protected readonly john_11_4 = john_11_4;
  protected readonly john_3_16_18 = john_3_16_18;
  protected readonly matt_26_63_64 = matt_26_63_64;
  protected readonly mark_14_61_62 = mark_14_61_62;
}
