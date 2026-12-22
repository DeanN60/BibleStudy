import { Component } from '@angular/core';
import {HomeSubMenu} from "../../home-sub-menu/home-sub-menu";
import {SubMenu} from "../sub-menu/sub-menu";

@Component({
  selector: 'app-textus-receptus',
    imports: [
        HomeSubMenu,
        SubMenu
    ],
  templateUrl: './textus-receptus.html',
  styleUrl: '../key-versions.scss',
})
export class TextusReceptus {

}
