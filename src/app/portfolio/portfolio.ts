import { Component, ElementRef, input, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { log } from 'node:console';
interface image {
  img: string
}

console.log("hiii");

@Component({
  selector: 'app-portfolio',
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {

  



  imgList: image[] = [
    { img: 'images/poert1.png' },
    { img: 'images/port2.png' },
    { img: 'images/port3.png' },
    { img: 'images/poert1.png' },
    { img: 'images/port2.png' },
    { img: 'images/port3.png' },


  ];
}
