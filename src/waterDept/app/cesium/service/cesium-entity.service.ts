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

  showEntitiesById(viewer: any, targetEntityId: string, state: boolean) {
    viewer.entities.values.forEach((entity: any) => {
      if (entity.id && entity.id.indexOf(targetEntityId) === 0) {
        entity.show = state;
      }
    });
  }
  removeAllEntities(viewer: any) {
    viewer.entities.removeAll();
  }
}
