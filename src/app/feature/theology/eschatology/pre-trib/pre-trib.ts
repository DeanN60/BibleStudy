import {ChangeDetectionStrategy, Component} from '@angular/core';
import {TheologySubMenu} from '../../theology-sub-menu/theology-sub-menu';
import {RightSubMenu} from "../right-sub-menu/right-sub-menu";
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Book} from '@core/book/book';
import {againstHereChap29p1} from '@books/Against Heresies/Book 5/chapter_29';
import {iThessalonians_4_13_18} from '@books/I Thessalonians/iThessalonians_4';
import {john_14_1_4} from '@books/John/john_14';
import {isaiah_26_19_21} from '@books/Isaiah/isaiah_26';
import {matt_25_34_40} from '@books/Matthew/matt_25';
import {john_10_3} from '@books/John/john_10';
import {rev_4_1} from '@books/Revelation/rev_4';

@Component({
  selector: 'app-pre-trib',
  imports: [
    TheologySubMenu,
    RightSubMenu,
    Book
  ],
  templateUrl: './pre-trib.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../eschatology.scss',
})
export class PreTrib extends BasePageWithSubtitle {
  override pageSubtitle = "Eschatology - Pre-Tribulation";

  protected readonly againstHereChap29p1 = againstHereChap29p1;
  protected readonly iThessalonians_4_13_18 = iThessalonians_4_13_18;
  protected readonly john_14_1_4 = john_14_1_4;
  protected readonly isaiah_26_19_21 = isaiah_26_19_21;
  protected readonly matt_25_34_40 = matt_25_34_40;
  protected readonly john_10_3 = john_10_3;
  protected readonly rev_4_1 = rev_4_1;
}
