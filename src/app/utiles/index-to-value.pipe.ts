import { Pipe, PipeTransform } from '@angular/core';
import {InfectionKorType, InfectionType} from '../config/settings.service';

@Pipe({
  name: 'InfectionIdxToValue'
})
export class InfectionIdxToValuePipe implements PipeTransform {

  transform(index: any): any {
    return InfectionKorType[index];
  }

}
