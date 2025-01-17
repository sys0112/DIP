export class CesiumNaming {


  public static STYLE_ENTITY_AREA  = 'style-entity-area-';
  public static STYLE_ENTITY_ROAD  = 'style-entity-road-';
  public static STYLE_ENTITY_SGG  = 'style-entity-sgg-';
  public static STYLE_ENTITY_EMD  = 'style-entity-emd-';
  public static STYLE_ENTITY_RIVER = 'style-entity-river-';


  public static MESUREMENT_ENTITY_DISTANCE = 'measurement-entity-distance-';
  public static MESUREMENT_ENTITY_AREA = 'measurement-entity-area-';
  public static MESUREMENT_ENTITY_HEIGHT = 'measurement-entity-height';

  public static BILLBOARD_ENTITY_CCTV = 'billboard-entity-cctv-';

  public static UUID() {
    let _s4 = () => {
      return ((1 + Math.random()) * 0x10000 | 0).toString(16).substring(1);
    }

    return _s4() + _s4() + '-' + _s4() + '-' + _s4() + '-' + _s4() + '-' + _s4() + _s4() + _s4();
  }
}
