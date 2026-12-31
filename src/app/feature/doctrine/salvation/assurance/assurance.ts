import {ChangeDetectionStrategy, Component} from '@angular/core';
import {SubMenu} from "../../doctrine-sub-menu/sub-menu";
import {RightSubMenu} from '../right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Book} from '@core/book';
import {iJohn_5_11_13} from '@books/I John/iJohn_5';
import {eph_2_8_9} from '@books/Ephesians/eph_2';
import {john_10_27_29} from '@books/John/john_10';
import {rom_8_1, rom_8_15_16, rom_8_38_39} from '@books/Romans/rom_8';
import {eph_1_13_14} from '@books/Ephesians/eph_1';
import {iiCor_5_17} from '@books/II Corinithians/iiCor_5';
import {iJohn_2_3_6} from '@books/I John/iJohn_2';
import {iJohn_3_14} from '@books/I John/iJohn_3';
import {gal_5_22_23} from '@books/Galatians/gal_5';
import {iJohn_1_8_10} from '@books/I John/iJohn_1';

@Component({
  selector: 'app-assurance',
  imports: [
    SubMenu,
    RightSubMenu,
    Book
  ],
  templateUrl: './assurance.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: '../salvation.scss',
})
export class Assurance extends BasePageWithSubtitle {
    override pageSubtitle = "Assurance";
  protected readonly iJohn_5_11_13 = iJohn_5_11_13;
  protected readonly eph_2_8_9 = eph_2_8_9;
  protected readonly john_10_27_29 = john_10_27_29;
  protected readonly rom_8_1 = rom_8_1;
  protected readonly rom_8_38_39 = rom_8_38_39;
  protected readonly rom_8_15_16 = rom_8_15_16;
  protected readonly eph_1_13_14 = eph_1_13_14;
  protected readonly iiCor_5_17 = iiCor_5_17;
  protected readonly iJohn_2_3_6 = iJohn_2_3_6;
  protected readonly iJohn_3_14 = iJohn_3_14;
  protected readonly gal_5_22_23 = gal_5_22_23;
  protected readonly iJohn_1_8_10 = iJohn_1_8_10;
}
