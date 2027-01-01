import { useEffect, useRef } from 'react'

// Full-screen WebGL background: a blueprint grid laid over slow-moving
// contour lines. The grid bends like a lens around the cursor.

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<4;i++){v+=a*noise(p);p*=2.02;a*=.5;}
  return v;
}
float grid(vec2 w,float cells,float px){
  vec2 g=abs(fract(w*cells-.5)-.5);
  float d=min(g.x,g.y);
  float t=px*cells;
  return 1.-smoothstep(t*.5,t*1.6,d);
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec2 m=(uMouse-.5*uRes)/uRes.y;
  float d=length(p-m);
  float px=1./uRes.y;

  vec2 q=p;
  q.y+=uScroll*.45;
  float n=fbm(q*1.5+vec2(uTime*.035,-uTime*.025));

  vec2 w=q+(n-.5)*.16;
  w-=(p-m)*.16*exp(-d*d*8.);

  float minor=grid(w,10.,px);
  float major=grid(w,2.5,px);

  float c=abs(fract(n*9.+uTime*.02)-.5);
  float contour=1.-smoothstep(.015,.05,c);

  float near=exp(-d*d*5.);

  vec3 col=vec3(.043,.050,.062);
  col+=vec3(.10,.13,.20)*n*.10;
  vec3 blue=vec3(.43,.66,1.);
  vec3 amber=vec3(1.,.69,.13);
  col+=blue*minor*(.045+near*.22);
  col+=blue*major*(.07+near*.25);
  col+=mix(blue,amber,near)*contour*(.035+near*.18);
  col+=amber*near*.07;

  float v=smoothstep(1.25,.25,length(p));
  col*=mix(.55,1.,v);
  gl_FragColor=vec4(col,1.);
}
`

export default function Shader() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false })
    if (!gl) {
      canvas.classList.add('no-gl')
      return
    }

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
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.classList.add('no-gl')
      return
    }
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uMouse = gl.getUniformLocation(prog, 'uMouse')
    const uScroll = gl.getUniformLocation(prog, 'uScroll')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dpr = 1
    let w = 0
    let h = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = Math.floor(window.innerWidth * dpr)
      h = Math.floor(window.innerHeight * dpr)
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
      if (!mouse.tx && !mouse.ty) {
        mouse.tx = mouse.x = w * 0.7
        mouse.ty = mouse.y = h * 0.6
      }
    }
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX * dpr
      mouse.ty = (window.innerHeight - e.clientY) * dpr
    }

    let raf = 0
    const t0 = performance.now()
    const frame = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06
      gl.uniform2f(uRes, w, h)
      gl.uniform1f(uTime, (performance.now() - t0) / 1000)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uScroll, window.scrollY / Math.max(window.innerHeight, 1))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (!reduce && !document.hidden) raf = requestAnimationFrame(frame)
    }
    const onVisible = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(frame)
    }
    const onScrollStatic = () => reduce && frame()

    resize()
    frame()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScrollStatic, { passive: true })
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScrollStatic)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  return <canvas ref={ref} className="shader" aria-hidden="true" />
}
