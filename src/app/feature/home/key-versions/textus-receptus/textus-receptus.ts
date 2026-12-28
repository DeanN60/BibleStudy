import { Component } from '@angular/core';
import {HomeSubMenu} from "../../home-sub-menu/home-sub-menu";
import {RightSubMenu} from "../right-sub-menu/right-sub-menu";

@Component({
  selector: 'app-textus-receptus',
    imports: [
        HomeSubMenu,
        RightSubMenu
    ],
  templateUrl: './textus-receptus.html',
  styleUrl: '../key-versions.scss',
})
export class TextusReceptus {

}
