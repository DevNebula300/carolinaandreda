import { useRef, useEffect } from 'react'

// Exact Squarespace liquid effect GLSL shader (extracted from their CDN)
const VERT = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  varying vec2 vBaseUv;
  uniform vec2 uCoverScale;
  void main() {
    vec2 base = (aPosition + 1.0) * 0.5;
    base.y = 1.0 - base.y;
    vBaseUv = base;
    vUv = (base - 0.5) * uCoverScale + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`

const FRAG = `
  precision mediump float;

  vec3 mod289v3(vec3 x){return x-floor(x*(1./289.))*289.;}
  vec4 mod289v4(vec4 x){return x-floor(x*(1./289.))*289.;}
  vec4 permute(vec4 x){return mod289v4(((x*34.)+1.)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}

  float snoise(vec3 v){
    const vec2 C=vec2(1./6.,1./3.);
    const vec4 D=vec4(0.,.5,1.,2.);
    vec3 i=floor(v+dot(v,C.yyy));
    vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz);
    vec3 l=1.-g;
    vec3 i1=min(g.xyz,l.zxy);
    vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx;
    vec3 x2=x0-i2+C.yyy;
    vec3 x3=x0-D.yyy;
    i=mod289v3(i);
    vec4 p=permute(permute(permute(
      i.z+vec4(0.,i1.z,i2.z,1.))
      +i.y+vec4(0.,i1.y,i2.y,1.))
      +i.x+vec4(0.,i1.x,i2.x,1.));
    float n_=0.142857142857;
    vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.*floor(p*ns.z*ns.z);
    vec4 x_=floor(j*ns.z);
    vec4 y_=floor(j-7.*x_);
    vec4 x=x_*ns.x+ns.yyyy;
    vec4 y=y_*ns.x+ns.yyyy;
    vec4 h=1.-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy);
    vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.+1.;
    vec4 s1=floor(b1)*2.+1.;
    vec4 sh=-step(h,vec4(0.));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
    vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x);
    vec3 p1=vec3(a0.zw,h.y);
    vec3 p2=vec3(a1.xy,h.z);
    vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
    vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);
    m=m*m;
    return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }

  float ease(float t){float f=t-1.;return f*f*f+1.;}

  uniform float uComplexity;
  uniform float uDirection;
  uniform float uIntensity;
  uniform float uSeed;
  uniform float uShadow;
  uniform float uSmoothness;
  uniform float uTime;
  uniform float uMorphTime;
  uniform sampler2D uImage;

  varying vec2 vUv;
  varying vec2 vBaseUv;

  vec2 rotate2(vec2 uv,float a){float c=cos(a);float s=sin(a);return vec2(uv.x*c+uv.y*s,-uv.x*s+uv.y*c);}

  float getNoise(vec2 uv){
    vec2 dir=rotate2(vec2(uTime),uDirection);
    return 1.-snoise(vec3(uv*uComplexity+dir,uMorphTime)+uSeed);
  }

  void main(){
    // noise computed on base UV for consistent pattern
    float noise=1.-ease(smoothstep(1.-uSmoothness,1.,1.-getNoise(vBaseUv)))*uIntensity;
    float shadow=smoothstep(1.-uIntensity,1.,noise)*uShadow*.5;
    // displacement applied to cover UV
    vec2 uv=(vUv-.5)*noise+.5;
    vec4 tx=texture2D(uImage,uv);
    gl_FragColor=vec4(tx.rgb,1.)-vec4(vec3(shadow),0.);
  }
`

interface Props {
  imageSrc: string
}

export default function LiquidHero({ imageSrc }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let alive = true
    let animId = 0
    let uTime = 0
    let uMorphTime = 0

    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) return

    // compile shader helper
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }

    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    // Quad buffer
    const buf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(prog, 'aPosition')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    // Uniforms
    const U = (name: string) => gl.getUniformLocation(prog, name)
    const uLoc = {
      complexity: U('uComplexity'),
      direction: U('uDirection'),
      intensity: U('uIntensity'),
      seed: U('uSeed'),
      shadow: U('uShadow'),
      smoothness: U('uSmoothness'),
      time: U('uTime'),
      morphTime: U('uMorphTime'),
      image: U('uImage'),
      coverScale: U('uCoverScale'),
    }

    // Squarespace liquid effect values (matched to original site)
    gl.uniform1f(uLoc.complexity, 1.2)
    gl.uniform1f(uLoc.direction, 45 * Math.PI / 180)
    gl.uniform1f(uLoc.intensity, 0.12)   // subtle, like original
    gl.uniform1f(uLoc.seed, 42.0)
    gl.uniform1f(uLoc.shadow, 0.0)
    gl.uniform1f(uLoc.smoothness, 0.80)
    gl.uniform1i(uLoc.image, 0)
    gl.uniform2f(uLoc.coverScale, 1, 1) // updated after image/resize

    // Texture
    const tex = gl.createTexture()!
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    // 1x1 dark green placeholder
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array([26, 58, 46, 255]))

    let imgNaturalW = 1, imgNaturalH = 1

    const updateCoverScale = () => {
      const canvasAR = canvas.offsetWidth / canvas.offsetHeight
      const imgAR = imgNaturalW / imgNaturalH
      // "cover": scale UVs so image fills canvas
      if (canvasAR > imgAR) {
        // canvas wider than image → crop top/bottom
        gl.uniform2f(uLoc.coverScale, 1, canvasAR / imgAR)
      } else {
        // canvas taller than image → crop left/right
        gl.uniform2f(uLoc.coverScale, imgAR / canvasAR, 1)
      }
    }

    const img = new Image()
    img.onload = () => {
      if (!alive) return
      imgNaturalW = img.naturalWidth
      imgNaturalH = img.naturalHeight
      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      updateCoverScale()
    }
    img.src = imageSrc

    // Resize: use window dimensions since canvas-container is position:fixed
    const resize = () => {
      if (!alive) return
      const dpr = Math.min(window.devicePixelRatio, 2)
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width  = w * dpr
      canvas.height = h * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      updateCoverScale()
    }
    resize()
    window.addEventListener('resize', resize)
    const ro = new ResizeObserver(resize)
    ro.observe(document.documentElement)

    // Render loop
    const render = () => {
      if (!alive) return
      uTime += 50 * 5e-5
      uMorphTime += 50 * 1e-4
      gl.uniform1f(uLoc.time, uTime)
      gl.uniform1f(uLoc.morphTime, uMorphTime)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      animId = requestAnimationFrame(render)
    }
    animId = requestAnimationFrame(render)

    return () => {
      alive = false
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      ro.disconnect()
    }
  }, [imageSrc])

  return (
    <canvas
      ref={canvasRef}
      style={{ display: 'block' }}
    />
  )
}
