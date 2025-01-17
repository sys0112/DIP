import {Pipe, PipeTransform} from '@angular/core';
import {DatePipe} from '@angular/common';

@Pipe({
  name: 'customDate'
})
export class CustomDatePipe extends DatePipe implements PipeTransform {

  override transform(value: any, args?: any): any {
    let trigger = '';
    if(new Date(value).getHours() > 12) {
      trigger = '오후';
    } else {
      trigger = '오전';
    }
    return super.transform(value, `${trigger} hh:mm`);
  }
}
