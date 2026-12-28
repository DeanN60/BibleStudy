import {ChangeDetectionStrategy, Component} from '@angular/core';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Definition, iDefinition} from '@core/definition/definition';
import {TheologySubMenu} from '../theology-sub-menu/theology-sub-menu';
import {RightSubMenu} from './right-sub-menu/right-sub-menu';

@Component({
  selector: 'app-systematic',
  imports: [
    Definition,
    TheologySubMenu,
    RightSubMenu
  ],
  styleUrl: './systematic.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './systematic.html',
})
export class Systematic extends BasePageWithSubtitle {
  override pageSubtitle = "Systematic";

  systematicDefinition = {
    source: "Got Questions",
    term: "Systematic",
    type: "noun",
    definitions: [
      {def: "Systematic theology is, therefore, the division of theology into systems that explain its various areas"}
    ]
  } as iDefinition;
}
