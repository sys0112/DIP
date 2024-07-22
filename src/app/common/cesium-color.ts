declare const Cesium: any;

export class CesiumColor {

  public static ORANGE_ALPHA = Cesium.Color.fromBytes(255, 138, 0, 80);
  public static ORANGE = Cesium.Color.fromBytes(255, 138, 0, 255);

  public static BLUE_ALPHA = Cesium.Color.fromBytes(0, 135, 183, 100);
  public static BLUE = Cesium.Color.fromBytes(0, 135, 183, 255);

  public static YELLOW_ALPHA = Cesium.Color.fromBytes(255, 255, 0, 140);
  public static YELLOW = Cesium.Color.fromBytes(255, 255, 0, 255);

  public static WHITE_ALPHA = Cesium.Color.fromBytes(255, 255, 255, 80);
  public static WHITE = Cesium.Color.fromBytes(255, 255, 255,  255);
}
