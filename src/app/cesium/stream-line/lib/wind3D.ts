declare const Cesium: any;
import { DataProcess } from "./dataProcess";
import { Util } from "./util";
import { ParticleSystem } from "./particleSystem";

export class Wind3D {

  viewer: any;
  scene: any;
  camera: any;
  viewerParameters: any;
  globeBoundingSphere: any;
  particleSystem: any;
  imageryLayers:any;
  data: any;
  getUserInput = {
    globeLayer: { name: "WorldTerrain", type: "WorldTerrain" }, // 배경 지도 타입(지도 레이어 속성)
    // maxParticles: 64 * 64, // 선의 개수
    maxParticles: 64 * 64, // 선의 개수
    particleHeight: 50.0, // 선의 높이
    particlesTextureSize: 64, // 선의 넓이
    fadeOpacity: 0.996,  // 선이 표시된 후 사라지는 시간(초)
    dropRate: 0.003,     // 총 선의 개수중 표시할 비율
    dropRateBump: 0.01, // 표시된 선중 부딪치는 비율
    speedFactor: 0.1,   // 선이 움직이는 속도
    lineWidth: 2.0,     // 선의 넓이
  }

  constructor(viewer: any) {
    this.viewer = viewer;
    this.scene = viewer.scene;
    this.camera = viewer.camera;
    this.viewerParameters = {
      lonRange: new Cesium.Cartesian2(),
      latRange: new Cesium.Cartesian2(),
      pixelSize: 0.0
    };
    this.globeBoundingSphere = new Cesium.BoundingSphere(Cesium.Cartesian3.ZERO, 0.99 * 6378137.0);

    let dataProcess = new DataProcess();
    dataProcess.loadData().then(
      (data: any) => {
        this.data = data;
        this.updateViewerParameters();
        this.particleSystem = new ParticleSystem(this.scene.context, data, this.getUserInput, this.viewerParameters);
      }).then( () => {
        this.addPrimitives();
        this.setupEventListeners();
      }
    );

    this.imageryLayers = this.viewer.imageryLayers;
    // this.setGlobeLayer();
    // this.viewer.render();
  }

  addPrimitives() {
    // the order of primitives.add() should respect the dependency of primitives
    this.scene.primitives.add(this.particleSystem.particlesComputing.primitives.calculateSpeed);
    this.scene.primitives.add(this.particleSystem.particlesComputing.primitives.updatePosition);
    this.scene.primitives.add(this.particleSystem.particlesComputing.primitives.postProcessingPosition);

    this.scene.primitives.add(this.particleSystem.particlesRendering.primitives.segments);
    this.scene.primitives.add(this.particleSystem.particlesRendering.primitives.trails);
    this.scene.primitives.add(this.particleSystem.particlesRendering.primitives.screen);
  }

  updateViewerParameters() {

    this.viewerParameters.lonRange.x = this.data.lon.min;
    this.viewerParameters.lonRange.y = this.data.lon.max;
    this.viewerParameters.latRange.x = this.data.lat.min;
    this.viewerParameters.latRange.y = this.data.lat.max;

    let pixelSize = this.camera.getPixelSize(
      this.globeBoundingSphere,
      this.scene.drawingBufferWidth,
      this.scene.drawingBufferHeight
    );

    console.log(pixelSize);
    if (pixelSize > 0) {
      this.viewerParameters.pixelSize = pixelSize;
    }
  }

  setGlobeLayer() {
    this.viewer.imageryLayers.removeAll();
    this.viewer.terrainProvider = new Cesium.EllipsoidTerrainProvider();

    this.viewer.imageryLayers.addImageryProvider(new Cesium.IonImageryProvider({ assetId: 2 }));
    this.viewer.terrainProvider = Cesium.createWorldTerrain();
  }

  setupEventListeners() {

    this.camera.moveStart.addEventListener( () => {
      this.scene.primitives.show = false;
    });

    this.camera.moveEnd.addEventListener( () => {
      this.updateViewerParameters();
      this.particleSystem.applyViewerParameters(this.viewerParameters);
      this.scene.primitives.show = true;
    });

    let resized = false;
    window.addEventListener("resize",  () => {
      resized = true;
      this.scene.primitives.show = false;
      this.scene.primitives.removeAll();
    });

    this.scene.preRender.addEventListener( () => {
      if (resized) {
        this.particleSystem.canvasResize(this.scene.context);
        resized = false;
        this.addPrimitives();
        this.scene.primitives.show = true;
      }
    });

    window.addEventListener('particleSystemOptionsChanged',  () => {
      this.particleSystem.applyUserInput(this.getUserInput);
    });
    window.addEventListener('layerOptionsChanged', () => {
      this.setGlobeLayer();
    });
  }

  // debug() {
  //   const that = this;
  //
  //   let animate = function () {
  //     that.viewer.resize();
  //     that.viewer.render();
  //     requestAnimationFrame(animate);
  //   }
  //
  //   let spector = new SPECTOR.Spector();
  //   spector.displayUI();
  //   spector.spyCanvases();
  //
  //   animate();
  // }
}
