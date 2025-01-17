import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
declare const $: any;
@Component({
  selector: 'app-chatting',
  templateUrl: './chatting.component.html',
  styleUrls: ['./chatting.component.css']
})
export class ChattingComponent implements OnInit {
  @ViewChild('messageEle') messageEle!: ElementRef;
  chats: Chat[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  sendMessage() {
    const message = this.messageEle.nativeElement.value;
    if(message === '') {
      return;
    }
    this.chats.push({
      message: message,
      date: Date.now()
    });
    this.messageEle.nativeElement.value = '';
  }
}

export interface Chat {
  message: string;
  date: number;
}
