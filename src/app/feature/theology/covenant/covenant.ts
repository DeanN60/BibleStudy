import {ChangeDetectionStrategy, Component} from '@angular/core';
import {RightSubMenu} from './right-sub-menu/right-sub-menu';
import {BasePageWithSubtitle} from '@core/base-page-with-subtitle/base-page-with-subtitle';
import {Definition, iDefinition} from '@core/definition/definition';
import {TheologySubMenu} from "../theology-sub-menu/theology-sub-menu";

@Component({
  selector: 'app-covenant',
  imports: [
    RightSubMenu,
    Definition,
    TheologySubMenu
  ],
  styleUrl: './covenant.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './covenant.html',
})
export class Covenant extends BasePageWithSubtitle {
  override pageSubtitle = "Covenant";

  covenantDefinition = {
    source: "Ligonier Ministries",
    term: "Covenant Theology",
    type: "noun",
    definitions: [
      {def: "Covenant theology is a hermeneutical framework that seeks to understand the Bible according to its covenantal structure."}
    ]
  } as iDefinition;
}
