import {Component, EventEmitter, Input, OnChanges, OnDestroy, Output} from '@angular/core';
import {CctvComponentData} from "../../../interface/cctv.interface";
import {DataShareService} from "../../common-service/data-share.service";
import {CctvService} from "./cctv.service";

declare const Hls:any;

@Component({
  selector: 'app-cctv',
  templateUrl: './cctv.component.html',
  styleUrls: ['./cctv.component.css'],
})
export class CctvComponent implements OnChanges, OnDestroy{

  @Input() cctvComponentData: any; //CctvComponentData | undefined;
  @Input() viewer: any;//

  @Output() cctvComponentOutData = new EventEmitter<any>();

  x = '0';
  y = '0';
  cctvName = '';
  url = '';
  hls: any = undefined;
  viewLoadingImage = true;
  eventHandler:any = undefined;

  constructor(private dataShareService: DataShareService,
              private cctvService: CctvService) { }

  updateComponent() {
    this.url = this.cctvComponentData?.url || '0';
    this.x = this.cctvComponentData?.x + 'px'|| '0';
    this.y = this.cctvComponentData?.y + 'px'|| '0';

    /** cctv 컴포넌트가 활성화 중 일때 다른 빌보드를 클릭하여 cctv를 오픈하는 경우 **/
    if(this.cctvName != this.cctvComponentData?.cctvName) {
      // cctv 동영상 변경
      this.playVideo();
    }
    /** 동일한 빌보드를 클릭하여 오픈한 경우 **/
    else {
      // 별도 작업 없음 동영상 재생 유지
    }

    /** cctv 이벤트 핸들러가 활성화 되어있지 않은 경우 **/
    if(this.eventHandler == undefined) {
      console.log('2 ::: this.eventHandler == undefined ');
      this.eventHandler = this.cctvService.addCctvEventHandler(this.viewer);
    }
    /** cctv 이벤트 핸들러가 활성화 된 경우 **/
    else {

    }

    this.cctvName = this.cctvComponentData?.cctvName || '0';
  }

  ngOnChanges() {
    console.log('1 ::: ngOnChanges ');
    this.updateComponent();
  }

  playVideo() {
    let videoPlayer = document.querySelector('#videoPlayer');

    if(Hls.isSupported()) {
      this.hls = new Hls();
      this.hls.loadSource(this.url); // 동영상경로
      this.hls.attachMedia(videoPlayer);
      this.hls.on(Hls.Events.MANIFEST_PARSED, () => {
        // @ts-ignore
        videoPlayer.play();
        this.viewLoadingImage = false;
      });
    }
    else if(!Hls.isSupported()){
      this.viewLoadingImage = true;
    }
    else {
      this.viewLoadingImage = false;
    }
  }

  removeEventHandler() {
    if(this.eventHandler != undefined) {
      this.cctvService.removeCctvEventHandler(this.eventHandler.eventHandler);
      this.cctvService.removeCctvCameraHandler(this.eventHandler.cameraMoveEndHandler);
      this.eventHandler = undefined;
    }
  }

  close() {
    console.log('End1 ::: close ');
    this.removeEventHandler();
    this.hls = undefined;
    this.cctvComponentData = undefined;
    this.cctvComponentOutData.emit(new CctvComponentData(false));
  }

  ngOnDestroy() {
    console.log('End2 ::: ngOnDestroy ');
    this.removeEventHandler();
    this.hls = undefined
    this.cctvComponentData = undefined;
  }

}
