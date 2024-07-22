import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CesiumEntityService {

  constructor() { }

  removeEntitiesById(viewer: any, targetEntityId: string) {
    let deleteTargetEntityArray = new Array();

    viewer.entities.values.forEach((item:any, index:any, array:any) => {
      if(item.id.indexOf(targetEntityId) == 0)
        deleteTargetEntityArray.push(item);
    });

    deleteTargetEntityArray.forEach((item:any) => {
      viewer.entities.remove(item);
    });
  }

  removeAllEntities(viewer: any) {
    viewer.entities.removeAll();
  }
}
