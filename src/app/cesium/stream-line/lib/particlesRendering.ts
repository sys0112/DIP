declare const Cesium: any;
import { Util } from "./util";
import { CustomPrimitive } from "./customPrimitive";

export class ParticlesRendering {

  public textures: any;
  public framebuffers: any;
  public primitives: any;

  constructor(context: any, data: any, userInput: any, viewerParameters: any, particlesComputing: any) {
    this.createRenderingTextures(context, data);
    this.createRenderingFramebuffers(context);
    this.createRenderingPrimitives(context, userInput, viewerParameters, particlesComputing);
  }

  createRenderingTextures(context: any, data: any) {
    const colorTextureOptions = {
      context: context,
      width: context.drawingBufferWidth,
      height: context.drawingBufferHeight,
      pixelFormat: Cesium.PixelFormat.RGBA,
      pixelDatatype: Cesium.PixelDatatype.UNSIGNED_BYTE
    };
    const depthTextureOptions = {
      context: context,
      width: context.drawingBufferWidth,
      height: context.drawingBufferHeight,
      pixelFormat: Cesium.PixelFormat.DEPTH_COMPONENT,
      pixelDatatype: Cesium.PixelDatatype.UNSIGNED_INT
    };

    this.textures = {
      segmentsColor: Util.createTexture(colorTextureOptions, null),
      segmentsDepth: Util.createTexture(depthTextureOptions,null),
      currentTrailsColor: Util.createTexture(colorTextureOptions, null),
      currentTrailsDepth: Util.createTexture(depthTextureOptions, null),
      nextTrailsColor: Util.createTexture(colorTextureOptions, null),
      nextTrailsDepth: Util.createTexture(depthTextureOptions, null),
    };
  }

  createRenderingFramebuffers(context: any) {
    this.framebuffers = {
      segments: Util.createFramebuffer(context, this.textures.segmentsColor, this.textures.segmentsDepth),
      currentTrails: Util.createFramebuffer(context, this.textures.currentTrailsColor, this.textures.currentTrailsDepth),
      nextTrails: Util.createFramebuffer(context, this.textures.nextTrailsColor, this.textures.nextTrailsDepth)
    }
  }

  createSegmentsGeometry(userInput: any) {
    const repeatVertex = 6;

    let st:any = [];
    for (let s = 0; s < userInput.particlesTextureSize; s++) {
      // debugger;
      for (let t = 0; t < userInput.particlesTextureSize; t++) {
        // debugger;
        for (let i = 0; i < repeatVertex; i++) {
          // debugger;
          if(s == 0 || t == 0) {
            st.push(0);
            st.push(0);
          }
          else {
            st.push(s / userInput.particlesTextureSize);
            st.push(t / userInput.particlesTextureSize);
          }
        }
      }
    }

    st = new Float32Array(st);

    let normal:any = [];
    const pointToUse = [-1, 0, 1];
    const offsetSign = [-1, 1];
    for (let i = 0; i < userInput.maxParticles; i++) {
      for (let j = 0; j < pointToUse.length; j++) {
        for (let k = 0; k < offsetSign.length; k++) {
          normal.push(pointToUse[j]);
          normal.push(offsetSign[k]);
          normal.push(0);
        }
      }
    }
    normal = new Float32Array(normal);

    const indexSize = 12 * userInput.maxParticles;
    let vertexIndexes = new Uint32Array(indexSize);
    for (let i = 0, j = 0, vertex = 0; i < userInput.maxParticles; i++) {
      vertexIndexes[j++] = vertex + 0;
      vertexIndexes[j++] = vertex + 1;
      vertexIndexes[j++] = vertex + 2;

      vertexIndexes[j++] = vertex + 2;
      vertexIndexes[j++] = vertex + 1;
      vertexIndexes[j++] = vertex + 3;

      vertexIndexes[j++] = vertex + 2;
      vertexIndexes[j++] = vertex + 4;
      vertexIndexes[j++] = vertex + 3;

      vertexIndexes[j++] = vertex + 4;
      vertexIndexes[j++] = vertex + 3;
      vertexIndexes[j++] = vertex + 5;

      vertex += repeatVertex;
    }

    let geometryAttributes = new Cesium.GeometryAttributes();
    geometryAttributes.st =
      new Cesium.GeometryAttribute({
        componentDatatype: Cesium.ComponentDatatype.FLOAT,
        componentsPerAttribute: 2,
        values: st
    });

    geometryAttributes.normal =
      new Cesium.GeometryAttribute({
        componentDatatype: Cesium.ComponentDatatype.FLOAT,
        componentsPerAttribute: 3,
        values: normal
    });

    return new Cesium.Geometry({ attributes: geometryAttributes, indices: vertexIndexes});
  }

  createRenderingPrimitives(context: any, userInput: any, viewerParameters: any, particlesComputing: any) {
    this.primitives = {
      segments: new CustomPrimitive({
        commandType: 'Draw',
        attributeLocations: {st: 0, normal: 1},
        geometry: this.createSegmentsGeometry(userInput),
        primitiveType: Cesium.PrimitiveType.TRIANGLES,
        uniformMap: {
          previousParticlesPosition: function () {
            return particlesComputing.particlesTextures.previousParticlesPosition;
          },
          currentParticlesPosition: function () {
            return particlesComputing.particlesTextures.currentParticlesPosition;
          },
          postProcessingPosition: function () {
            return particlesComputing.particlesTextures.postProcessingPosition;
          },
          aspect: function () {
            return context.drawingBufferWidth / context.drawingBufferHeight;
          },
          pixelSize: function () {
            return viewerParameters.pixelSize;
          },
          lineWidth: function () {
            return userInput.lineWidth;
          },
          particleHeight: function () {
            return userInput.particleHeight;
          }
        },
        vertexShaderSource: new Cesium.ShaderSource({
          sources: [Util.loadText('segmentDraw.vert')]
        }),
        fragmentShaderSource: new Cesium.ShaderSource({
          sources: [Util.loadText('segmentDraw.frag')]
        }),
        rawRenderState: Util.createRawRenderState({
          // undefined value means let Cesium deal with it
          viewport: undefined,
          depthTest: {enabled: true},
          depthMask: true
        }),
        framebuffer: this.framebuffers.segments,
        autoClear: true
      }),

      trails: new CustomPrimitive({
        commandType: 'Draw',
        attributeLocations: {position: 0, st: 1},
        geometry: Util.getFullscreenQuad(),
        primitiveType: Cesium.PrimitiveType.TRIANGLES,
        uniformMap: {
          segmentsColorTexture: () => {
            return this.textures.segmentsColor;
          },
          segmentsDepthTexture: () => {
            return this.textures.segmentsDepth;
          },
          currentTrailsColor: () => {
            return this.framebuffers.currentTrails.getColorTexture(0);
          },
          trailsDepthTexture: () => {
            return this.framebuffers.currentTrails.depthTexture;
          },
          fadeOpacity: function () {
            return userInput.fadeOpacity;
          }
        },
        // prevent Cesium from writing depth because the depth here should be written manually
        vertexShaderSource: new Cesium.ShaderSource({
          defines: ['DISABLE_GL_POSITION_LOG_DEPTH'],
          sources: [Util.loadText('fullscreen.vert')]
        }),
        fragmentShaderSource: new Cesium.ShaderSource({
          defines: ['DISABLE_LOG_DEPTH_FRAGMENT_WRITE'],
          sources: [Util.loadText('trailDraw.frag')]
        }),
        rawRenderState: Util.createRawRenderState({
          viewport: undefined,
          depthTest: {
            enabled: true,
            func: Cesium.DepthFunction.ALWAYS // always pass depth test for full control of depth information
          },
          depthMask: true
        }),
        framebuffer: this.framebuffers.nextTrails,
        autoClear: true,
        preExecute: () => {
          // swap framebuffers before binding
          let temp;
          temp = this.framebuffers.currentTrails;
          this.framebuffers.currentTrails = this.framebuffers.nextTrails;
          this.framebuffers.nextTrails = temp;

          // keep the framebuffers up to date
          this.primitives.trails.commandToExecute.framebuffer = this.framebuffers.nextTrails;
          this.primitives.trails.clearCommand.framebuffer = this.framebuffers.nextTrails;
        }
      }),

      screen: new CustomPrimitive({
        commandType: 'Draw',
        attributeLocations: {position: 0, st: 1},
        geometry: Util.getFullscreenQuad(),
        primitiveType: Cesium.PrimitiveType.TRIANGLES,
        uniformMap: {
          trailsColorTexture: () => {
            return this.framebuffers.nextTrails.getColorTexture(0);
          },
          trailsDepthTexture: () => {
            return this.framebuffers.nextTrails.depthTexture;
          }
        },
        // prevent Cesium from writing depth because the depth here should be written manually
        vertexShaderSource: new Cesium.ShaderSource({
          defines: ['DISABLE_GL_POSITION_LOG_DEPTH'],
          sources: [Util.loadText('fullscreen.vert')]
        }),
        fragmentShaderSource: new Cesium.ShaderSource({
          defines: ['DISABLE_LOG_DEPTH_FRAGMENT_WRITE'],
          sources: [Util.loadText('screenDraw.frag')]
        }),
        rawRenderState: Util.createRawRenderState({
          viewport: undefined,
          depthTest: {enabled: false},
          depthMask: true,
          blending: {enabled: true}
        }),
        framebuffer: undefined // undefined value means let Cesium deal with it
      })
    };
  }
}
