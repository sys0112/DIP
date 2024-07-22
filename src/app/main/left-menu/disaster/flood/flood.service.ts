import { Injectable } from '@angular/core';
declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class FloodService {

  viewer: any;
  scene: any;
  camera: any;

  viewModelTileset: any;

  constructor() { }

  pointClouds = ["St. Helens", "Church"];
  viewModel = {
    exampleTypes: this.pointClouds,
    currentExampleType: this.pointClouds[0],
    maximumScreenSpaceError: 16.0,
    geometricErrorScale: 1.0,
    maximumAttenuation: 0, // Equivalent to undefined
    baseResolution: 0, // Equivalent to undefined
    eyeDomeLightingStrength: 1.0,
    eyeDomeLightingRadius: 1.0,
  };


  tilesetToViewModel(tileset: any) {

    this.viewModelTileset = tileset;
    const pointCloudShading = tileset.pointCloudShading;

    this.viewModel.maximumScreenSpaceError = tileset.maximumScreenSpaceError;
    this.viewModel.geometricErrorScale = pointCloudShading.geometricErrorScale;
    this.viewModel.maximumAttenuation = pointCloudShading.maximumAttenuation ? pointCloudShading.maximumAttenuation : 0;
    this.viewModel.baseResolution = pointCloudShading.baseResolution ? pointCloudShading.baseResolution : 0;
    this.viewModel.eyeDomeLightingStrength = pointCloudShading.eyeDomeLightingStrength;
    this.viewModel.eyeDomeLightingRadius = pointCloudShading.eyeDomeLightingRadius;
  }

  reset() {
    this.viewer.scene.primitives.remove(this.viewModelTileset);
    this.viewModelTileset = undefined;
  }


  loadStHelens() {
    // Set the initial camera view to look at Mt. St. Helens
    const initialPosition = Cesium.Cartesian3.fromRadians(
      -2.1344873183780484,
      0.8071380277370774,
      5743.394497982162
    );
    const initialOrientation = new Cesium.HeadingPitchRoll.fromDegrees(
      112.99596671210358,
      -21.34390550872461,
      0.0716951918898415
    );
    this.viewer.scene.camera.setView({
      destination: initialPosition,
      orientation: initialOrientation,
      endTransform: Cesium.Matrix4.IDENTITY,
    });

    // Mt. St. Helens 3D Tileset generated from LAS provided by https://www.liblas.org/samples/
    // This tileset uses replacement refinement and has geometric error approximately equal to
    // the average interpoint distance in each tile.
    const tileset = new Cesium.Cesium3DTileset({
      url: Cesium.IonResource.fromAssetId(5713),
    });
    this.viewer.scene.primitives.add(tileset);

    tileset.maximumScreenSpaceError = 16.0;
    tileset.pointCloudShading.maximumAttenuation = undefined; // Will be based on maximumScreenSpaceError instead
    tileset.pointCloudShading.baseResolution = undefined;
    tileset.pointCloudShading.geometricErrorScale = 1.0;
    tileset.pointCloudShading.attenuation = true;
    tileset.pointCloudShading.eyeDomeLighting = true;

    this.tilesetToViewModel(tileset);
  }

  loadChurch() {
    // Point Cloud by Prof. Peter Allen, Columbia University Robotics Lab. Scanning by Alejandro Troccoli and Matei Ciocarlie.
    // This tileset uses additive refinement and has geometric error based on the bounding box size for each tile.
    const tileset = new Cesium.Cesium3DTileset({
      url: Cesium.IonResource.fromAssetId(16421),
    });
    this.viewer.scene.primitives.add(tileset);

    tileset.maximumScreenSpaceError = 16.0;
    tileset.pointCloudShading.maximumAttenuation = 4.0; // Don't allow points larger than 4 pixels.
    tileset.pointCloudShading.baseResolution = 0.05; // Assume an original capture resolution of 5 centimeters between neighboring points.
    tileset.pointCloudShading.geometricErrorScale = 0.5; // Applies to both geometric error and the base resolution.
    tileset.pointCloudShading.attenuation = true;
    tileset.pointCloudShading.eyeDomeLighting = true;

    this.viewer.scene.camera.setView({
      destination: new Cesium.Cartesian3(
        4401744.644145314,
        225051.41078911052,
        4595420.374784433
      ),
      orientation: new Cesium.HeadingPitchRoll(
        5.646733805039757,
        -0.276607153839886,
        6.281110875400085
      ),
    });

    this.tilesetToViewModel(tileset);
  }

  checkZero(newValue: any) {
    const newValueFloat = parseFloat(newValue);

    return newValueFloat === 0.0 ? undefined : newValueFloat;
  }

  runFlood(viewer: any) {
    this.viewer = viewer;
    this.scene = this.viewer.scene;
    this.camera = this.viewer.camera;

    this.loadStHelens();

    // Convert the viewModel members into knockout observables.
    Cesium.knockout.track(this.viewModel);

    // Bind the viewModel to the DOM elements of the UI that call for it.
    const toolbar = document.getElementById("toolbar");
    Cesium.knockout.applyBindings(this.viewModel, toolbar);

    Cesium.knockout
      .getObservable(this.viewModel, "currentExampleType")
      .subscribe((newValue: any) => {
        this.reset();
        if (newValue === this.pointClouds[0]) {
          this.loadStHelens();
        } else if (newValue === this.pointClouds[1]) {
          this.loadChurch();
        }
      });

    Cesium.knockout
      .getObservable(this.viewModel, "maximumScreenSpaceError")
      .subscribe((newValue: any) => {
        if (Cesium.defined(this.viewModelTileset)) {
          this.viewModelTileset.maximumScreenSpaceError = parseFloat(newValue);
        }
      });

    Cesium.knockout
      .getObservable(this.viewModel, "geometricErrorScale")
      .subscribe((newValue: any) => {
        if (Cesium.defined(this.viewModelTileset)) {
          this.viewModelTileset.pointCloudShading.geometricErrorScale = parseFloat(newValue);
        }
      });

    Cesium.knockout
      .getObservable(this.viewModel, "maximumAttenuation")
      .subscribe((newValue: any) => {
        if (Cesium.defined(this.viewModelTileset)) {
          this.viewModelTileset.pointCloudShading.maximumAttenuation = this.checkZero(newValue);
        }
      });

    Cesium.knockout
      .getObservable(this.viewModel, "baseResolution")
      .subscribe((newValue: any) => {
        if (Cesium.defined(this.viewModelTileset)) {
          this.viewModelTileset.pointCloudShading.baseResolution = this.checkZero(newValue);
        }
      });

    Cesium.knockout
      .getObservable(this.viewModel, "eyeDomeLightingStrength")
      .subscribe((newValue: any) => {
        if (Cesium.defined(this.viewModelTileset)) {
          this.viewModelTileset.pointCloudShading.eyeDomeLightingStrength = parseFloat(newValue);
        }
      });

    Cesium.knockout
      .getObservable(this.viewModel, "eyeDomeLightingRadius")
      .subscribe((newValue: any) => {
        if (Cesium.defined(this.viewModelTileset)) {
          this.viewModelTileset.pointCloudShading.eyeDomeLightingRadius = parseFloat(newValue);
        }
      });

    // Sandcastle.addToggleButton("Enable Attenuation", true,  (checked: any) => {
    //   if (Cesium.defined(this.viewModelTileset)) {
    //     this.viewModelTileset.pointCloudShading.attenuation = checked;
    //   }
    // });
    //
    // Sandcastle.addToggleButton("Enable Eye Dome Lighting", true, function (
    //   checked
    // ) {
    //   if (Cesium.defined(viewModelTileset)) {
    //     viewModelTileset.pointCloudShading.eyeDomeLighting = checked;
    //   }
    // });
  }
}
