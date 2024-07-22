declare const Cesium: any;
import { DataProcess } from "./dataProcess";
import { Util } from "./util";
import { CustomPrimitive } from "./customPrimitive";

export class ParticlesComputing {

  public windTextures: any;
  public particlesTextures: any;
  public primitives: any;

  constructor(context: any, data: any, userInput: any, viewerParameters: any) {
    this.createWindTextures(context, data);
    this.createParticlesTextures(context, userInput, viewerParameters, data);
    this.createComputingPrimitives(data, userInput, viewerParameters);
  }

  createWindTextures(context: any, data: any) {

    let windTextureOptions = {
      context: context,
      width: data.dimensions.lon,
      height: data.dimensions.lat * data.dimensions.lev,
      pixelFormat: Cesium.PixelFormat.LUMINANCE,
      pixelDatatype: Cesium.PixelDatatype.FLOAT,
      flipY: false,
      sampler: new Cesium.Sampler({
        // the values of texture will not be interpolated
        minificationFilter: Cesium.TextureMinificationFilter.NEAREST,
        magnificationFilter: Cesium.TextureMagnificationFilter.NEAREST
      })
    };

    this.windTextures = {
      U: Util.createTexture(windTextureOptions, data.U.array),
      V: Util.createTexture(windTextureOptions, data.V.array)
    };
  }

  createParticlesTextures(context: any, userInput: any, viewerParameters: any, data: any) {
    let particlesTextureOptions = {
      context: context,
      width: userInput.particlesTextureSize,
      height: userInput.particlesTextureSize,
      pixelFormat: Cesium.PixelFormat.RGBA,
      pixelDatatype: Cesium.PixelDatatype.FLOAT,
      flipY: false,
      sampler: new Cesium.Sampler({
        // the values of texture will not be interpolated
        minificationFilter: Cesium.TextureMinificationFilter.NEAREST,
        magnificationFilter: Cesium.TextureMagnificationFilter.NEAREST
      })
    };

    let particlesArray = DataProcess.randomizeParticles(userInput.maxParticles, viewerParameters, data)
    let zeroArray = new Float32Array(4 * userInput.maxParticles).fill(0);

    this.particlesTextures = {
      previousParticlesPosition: Util.createTexture(particlesTextureOptions, particlesArray),
      currentParticlesPosition: Util.createTexture(particlesTextureOptions, particlesArray),
      nextParticlesPosition: Util.createTexture(particlesTextureOptions, particlesArray),
      postProcessingPosition: Util.createTexture(particlesTextureOptions, particlesArray),
      particlesSpeed: Util.createTexture(particlesTextureOptions, zeroArray)
    };
  }

  destroyParticlesTextures() {
    Object.keys(this.particlesTextures).forEach((key) => {
      this.particlesTextures[key].destroy();
    });
  }

  createComputingPrimitives(data: any, userInput: any, viewerParameters: any) {
    const dimension = new Cesium.Cartesian3(data.dimensions.lon, data.dimensions.lat, data.dimensions.lev);

    console.log(data.lon.min, data.lat.min, data.lev.min);
    console.log(data.lon.max, data.lat.max, data.lev.max);

    const minimum = new Cesium.Cartesian3(data.lon.min, data.lat.min, data.lev.min);
    const maximum = new Cesium.Cartesian3(data.lon.max, data.lat.max, data.lev.max);
    const interval = new Cesium.Cartesian3(
      (maximum.x - minimum.x) / (dimension.x - 1),
      (maximum.y - minimum.y) / (dimension.y - 1),
      dimension.z > 1 ? (maximum.z - minimum.z) / (dimension.z - 1) : 1.0
    );
    const uSpeedRange = new Cesium.Cartesian2(data.U.min, data.U.max);
    const vSpeedRange = new Cesium.Cartesian2(data.V.min, data.V.max);
    this.primitives = {
      calculateSpeed: new CustomPrimitive({
        commandType: 'Compute',
        uniformMap: {
          U: () => {
            return this.windTextures.U;
          },
          V: () => {
            return this.windTextures.V;
          },
          currentParticlesPosition: () => {
            return this.particlesTextures.currentParticlesPosition;
          },
          dimension: () => {
            return dimension;
          },
          minimum: () => {
            return minimum;
          },
          maximum: () => {
            return maximum;
          },
          interval: () => {
            return interval;
          },
          uSpeedRange: () => {
            return uSpeedRange;
          },
          vSpeedRange: () => {
            return vSpeedRange;
          },
          pixelSize: () => {
            return viewerParameters.pixelSize;
          },
          speedFactor: () => {
            return userInput.speedFactor;
          }
        },
        fragmentShaderSource: new Cesium.ShaderSource({
          sources: [Util.loadText('calculateSpeed.frag')]
        }),
        outputTexture: this.particlesTextures.particlesSpeed,
        preExecute: () => {
          // swap textures before binding
          let temp;
          temp = this.particlesTextures.previousParticlesPosition;
          this.particlesTextures.previousParticlesPosition = this.particlesTextures.currentParticlesPosition;
          this.particlesTextures.currentParticlesPosition = this.particlesTextures.postProcessingPosition;
          this.particlesTextures.postProcessingPosition = temp;

          // keep the outputTexture up to date
          this.primitives.calculateSpeed.commandToExecute.outputTexture = this.particlesTextures.particlesSpeed;
        }
      }),
      updatePosition: new CustomPrimitive({
        commandType: 'Compute',
        uniformMap: {
          currentParticlesPosition: () => {
            return this.particlesTextures.currentParticlesPosition;
          },
          particlesSpeed: () => {
            return this.particlesTextures.particlesSpeed;
          }
        },
        fragmentShaderSource: new Cesium.ShaderSource({
          sources: [Util.loadText('updatePosition.frag')]
        }),
        outputTexture: this.particlesTextures.nextParticlesPosition,
        preExecute: () => {
          // keep the outputTexture up to date
          this.primitives.updatePosition.commandToExecute.outputTexture = this.particlesTextures.nextParticlesPosition;
        }
      }),
      postProcessingPosition: new CustomPrimitive({
        commandType: 'Compute',
        uniformMap: {
          nextParticlesPosition: () => {
            return this.particlesTextures.nextParticlesPosition;
          },
          particlesSpeed: () => {
            return this.particlesTextures.particlesSpeed;
          },
          lonRange: () => {
            return viewerParameters.lonRange;
          },
          latRange: () => {
            return viewerParameters.latRange;
          },
          randomCoefficient: () => {
            let randomCoefficient = Math.random();
            return randomCoefficient;
          },
          dropRate: () => {
            return userInput.dropRate;
          },
          dropRateBump: () => {
            return userInput.dropRateBump;
          }
        },
        fragmentShaderSource: new Cesium.ShaderSource({
          sources: [Util.loadText('postProcessingPosition.frag')]
        }),
        outputTexture: this.particlesTextures.postProcessingPosition,
        preExecute: () => {
          // keep the outputTexture up to date
          this.primitives.postProcessingPosition.commandToExecute.outputTexture = this.particlesTextures.postProcessingPosition;
        }
      })
    }
  }
}
