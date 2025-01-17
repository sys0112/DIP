export class GeoResource {

  public static GEOJSON_AREA_PATH = '/assets/data/geojson/area';
  public static GEOJSON_ROAD_PATH = '/assets/data/geojson/road';
  public static GEOJSON_RIVER_PATH = '/assets/data/geojson/river';

  /** 지역 정보 **/
  public static SEOUL_SIDO_POLYGON = `${GeoResource.GEOJSON_AREA_PATH}/seoul/seoul_sido.geojson`;
  public static SEOUL_SIDO_LABEL   = `${GeoResource.GEOJSON_AREA_PATH}/seoul/seoul_sido_label.geojson`;
  public static SEOUL_SGG_POLYGON  = `${GeoResource.GEOJSON_AREA_PATH}/seoul/seoul_sgg.geojson`;
  public static SEOUL_SGG_LABEL    = `${GeoResource.GEOJSON_AREA_PATH}/seoul/seoul_sgg_label.geojson`;
  public static SEOUL_UMD_POLYGON  = `${GeoResource.GEOJSON_AREA_PATH}/seoul/seoul_umd.geojson`;

  public static GYEONGGI_SIDO_POLYGON = `${GeoResource.GEOJSON_AREA_PATH}/gyeonggi/gyeonggi_sido.geojson`;
  public static GYEONGGI_SIDO_LABEL   = `${GeoResource.GEOJSON_AREA_PATH}/gyeonggi/gyeonggi_sido_label.geojson`;
  public static GYEONGGI_SGG_POLYGON  = `${GeoResource.GEOJSON_AREA_PATH}/gyeonggi/gyeonggi_sgg.geojson`;
  public static GYEONGGI_SGG_LABEL    = `${GeoResource.GEOJSON_AREA_PATH}/gyeonggi/gyeonggi_sgg_label.geojson`;
  public static GYEONGGI_UMD_POLYGON  = `${GeoResource.GEOJSON_AREA_PATH}/gyeonggi/gyeonggi_umd.geojson`;

  public static SIHUNG_SGG_POLYGON = `${GeoResource.GEOJSON_AREA_PATH}/sihung/sihung_sgg.geojson`;
  public static SIHUNG_SGG_LABEL   = `${GeoResource.GEOJSON_AREA_PATH}/sihung/sihung_sgg_label.geojson`;
  public static SIHUNG_UMD_POLYGON = `${GeoResource.GEOJSON_AREA_PATH}/sihung/sihung_umd.geojson`;
  public static SIHUNG_UMD_LABEL   = `${GeoResource.GEOJSON_AREA_PATH}/sihung/sihung_umd_label.geojson`;

  public static SONGPA_SGG_POLYGON = `${GeoResource.GEOJSON_AREA_PATH}/songpa/songpa_sgg.geojson`;
  public static SONGPA_SGG_LABEL   = `${GeoResource.GEOJSON_AREA_PATH}/songpa/songpa_sgg_label.geojson`;
  public static SONGPA_UMD_POLYGON = `${GeoResource.GEOJSON_AREA_PATH}/songpa/songpa_umd.geojson`;
  public static SONGPA_UMD_LABEL   = `${GeoResource.GEOJSON_AREA_PATH}/songpa/songpa_umd_label.geojson`;

  /** 도로 정보 **/
  public static SEOUL_ROAD_POLYLINE = `${GeoResource.GEOJSON_ROAD_PATH}/seoul/seoul_road.geojson`;
  public static SEOUL_ROAD_LABEL   = `${GeoResource.GEOJSON_ROAD_PATH}/seoul/seoul_road_label.geojson`;

  public static SIHUNG_ROAD_POLYLINE = `${GeoResource.GEOJSON_ROAD_PATH}/sihung/sihung_road.geojson`;
  public static SIHUNG_ROAD_LABEL   = `${GeoResource.GEOJSON_ROAD_PATH}/sihung/sihung_road_label.geojson`;

  /** 하천 정보 **/
  public static SEOUL_RIVER_LABEL   = `${GeoResource.GEOJSON_RIVER_PATH}/seoul/seoul_river.geojson`;
  public static SIHUNG_RIVER_LABEL   = `${GeoResource.GEOJSON_RIVER_PATH}/sihung/sihung_river.geojson`;

}
