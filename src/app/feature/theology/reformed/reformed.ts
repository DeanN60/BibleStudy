import {ChangeDetectionStrategy, Component} from '@angular/core';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Definition, iDefinition} from '@core/definition/definition';
import {TheologySubMenu} from '../theology-sub-menu/theology-sub-menu';
import {RightSubMenu} from './right-sub-menu/right-sub-menu';
import {luke_22_20} from '@books/Luke/luke_22';
import {Book} from '@core/book';

@Component({
  selector: 'app-reformed',
  imports: [
    Definition,
    TheologySubMenu,
    RightSubMenu,
    Book
  ],
  styleUrl: './reformed.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './reformed.html',
})
export class Reformed extends BasePageWithSubtitle {
  override pageSubtitle = "Reformed";

  reformedDefinition = {
    source: "Got Questions",
    term: "Reformed",
    type: "noun",
    definitions: [
      {def: "Reformed theology includes any system of belief that traces its roots back to the Protestant Reformation of the 16th Century"}
    ]
  } as iDefinition;
  protected readonly luke_22_20 = luke_22_20;
}
