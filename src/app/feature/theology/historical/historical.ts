import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RightSubMenu} from '../dispensation/right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Definition, iDefinition} from '@core/definition/definition';
import {TheologySubMenu} from "../theology-sub-menu/theology-sub-menu";

@Component({
  selector: 'app-historical',
  imports: [
    RightSubMenu,
    Definition,
    TheologySubMenu
  ],
  styleUrl: './historical.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './historical.html',
})
export class Historical extends BasePageWithSubtitle {
  override pageSubtitle = 'Historical';

  historicalDefinition = {
    source: "Got Questions",
    term: "Historical",
    type: "noun",
    definitions: [
      {def: "Historical theology is the study of the development and history of Christian doctrine."}
    ]
  } as iDefinition;
}
