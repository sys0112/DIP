import { Injectable } from '@angular/core';
declare const Cesium: any;

@Injectable({
  providedIn: 'root'
})
export class FireService {

  constructor() { }

  particleFire(viewer: any) {
    //Set the random number seed for consistent results.
    Cesium.Math.setRandomNumberSeed(3);

    //Set bounds of our simulation time
    const start = Cesium.JulianDate.fromDate(new Date(2015, 2, 25, 16));
    const stop = Cesium.JulianDate.addSeconds(start, 120, new Cesium.JulianDate());

    //Make sure viewer is at the desired time.
    viewer.clock.startTime = start.clone();
    viewer.clock.stopTime = stop.clone();
    viewer.clock.currentTime = start.clone();
    viewer.clock.clockRange = Cesium.ClockRange.LOOP_STOP; //Loop at the end
    viewer.clock.multiplier = 1;
    viewer.clock.shouldAnimate = true;


    const viewModel = {
      emissionRate: 100.0,
      gravity: 0.0,
      minimumParticleLife: 1.2,
      maximumParticleLife: 1.2,
      minimumSpeed: 1.0,
      maximumSpeed: 8.0,
      startScale: 4.0,
      endScale: 5.0,
      particleSize: 25.0,
    };

    const emitterModelMatrix = new Cesium.Matrix4();
    const translation = new Cesium.Cartesian3();
    const rotation = new Cesium.Quaternion();
    let hpr = new Cesium.HeadingPitchRoll();
    const trs = new Cesium.TranslationRotationScale();
    function computeEmitterModelMatrix() {
      hpr = Cesium.HeadingPitchRoll.fromDegrees(0.0, 0.0, 0.0, hpr);
      trs.translation = Cesium.Cartesian3.fromElements(
        -4.0,
        0.0,
        1.4,
        translation
      );
      trs.rotation = Cesium.Quaternion.fromHeadingPitchRoll(hpr, rotation);

      return Cesium.Matrix4.fromTranslationRotationScale(
        trs,
        emitterModelMatrix
      );
    }

    const gravityScratch = new Cesium.Cartesian3();

    function applyGravity(p: any, dt: any) {
      // We need to compute a local up vector for each particle in geocentric space.
      const position = p.position;

      Cesium.Cartesian3.normalize(position, gravityScratch);
      Cesium.Cartesian3.multiplyByScalar(
        gravityScratch,
        viewModel.gravity * dt,
        gravityScratch
      );

      p.velocity = Cesium.Cartesian3.add(
        p.velocity,
        gravityScratch,
        p.velocity
      );
    }

    const particleSystem = viewer.scene.primitives.add(
      new Cesium.ParticleSystem({
        image: "/assets/smoke.png",

        startColor: Cesium.Color.RED,
        endColor: Cesium.Color.WHITE.withAlpha(0.0),

        startScale: viewModel.startScale,
        endScale: viewModel.endScale,

        minimumParticleLife: viewModel.minimumParticleLife,
        maximumParticleLife: viewModel.maximumParticleLife,

        minimumSpeed: viewModel.minimumSpeed,
        maximumSpeed: viewModel.maximumSpeed,

        imageSize: new Cesium.Cartesian2(
          viewModel.particleSize,
          viewModel.particleSize
        ),

        emissionRate: viewModel.emissionRate,

        bursts: [
          // these burst will occasionally sync to create a multicolored effect
          new Cesium.ParticleBurst({
            time: 5.0,
            minimum: 10,
            maximum: 100,
          }),
          new Cesium.ParticleBurst({
            time: 10.0,
            minimum: 50,
            maximum: 100,
          }),
          new Cesium.ParticleBurst({
            time: 15.0,
            minimum: 200,
            maximum: 300,
          }),
        ],

        lifetime: 16.0,

        emitter: new Cesium.CircleEmitter(2.0),

        emitterModelMatrix: computeEmitterModelMatrix(),

        updateCallback: applyGravity,
      })
    );

    const p = {
      Lon: 127.42993114835251, Lat: 36.710627756490794
    }
    const boundingSphere = new Cesium.BoundingSphere();
    const cartographic = new Cesium.Cartographic()
    Cesium.Cartographic.fromCartesian(boundingSphere.center, Cesium.Ellipsoid.WGS84, cartographic);
    // const surface = Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, 0);
    // const offset = Cesium.Cartesian3.fromRadians(p.Lon, p.Lat, 0);
    // const surface = Cesium.Cartesian3.fromRadians(p.Lon, p.Lat, 0);
    const surface = Cesium.Cartesian3.fromDegrees(p.Lon, p.Lat, 2);
    // const offset = Cesium.Cartesian3.fromRadians(cartographic.longitude, cartographic.latitude, 0);
    // const translation2 = Cesium.Cartesian3.subtract(offset, surface, new Cesium.Cartesian3());
    const mat = Cesium.Matrix4.fromTranslation(surface);

    particleSystem.modelMatrix = mat;
  }
}
