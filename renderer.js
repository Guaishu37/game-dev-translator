// Analytic ray intersections, GGX highlights and a procedural studio environment.
// An orthonormal camera basis is shared with pointer picking in lab.js.
function createRenderer(canvas) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw Error("WebGL 2 unavailable");
  const program = gl.createProgram();
  function shader(type, source) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
    gl.deleteShader(sh);
  }
  shader(
    gl.VERTEX_SHADER,
    `#version 300 es
 out vec2 coord;
 void main(){
 vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
 coord=p*2.-1.;gl_Position=vec4(coord,0,1);}
 `,
  );
  shader(
    gl.FRAGMENT_SHADER,
    `#version 300 es
 precision highp float;
 in vec2 coord;
 out vec4 frag;
 uniform vec3 eye,forward,right,up,source,rgb,params;
 uniform vec3 A,B,C,target;
 uniform int scene;
 uniform float strength,softness,sky;
 const float PI=3.14159265;
 vec3 ro,rd,N,base;
 float nearest,metal,rough,lit;
 void surface(float d,vec3 n,vec3 paint,float m,float r,float l){
  if(d>0.001&&d<nearest){nearest=d;N=n;base=paint;metal=m;rough=r;lit=l;}
 }
 void sphere(vec3 o,float radius,vec3 paint,float m,float r,float l){
  vec3 v=o-ro;float b=dot(rd,v),h=b*b-dot(v,v)+radius*radius;
  if(h<=0.)return;
  float d=b-sqrt(h);surface(d,(rd*d-v)/radius,paint,m,r,l);
 }
 // Intersect a finite cylinder between two bone endpoints.
 void limb(vec3 a,vec3 b,float radius,vec3 paint){
  float len=length(b-a);vec3 axis=(b-a)/len,q=ro-a;
  vec3 v=rd-dot(rd,axis)*axis,w=q-dot(q,axis)*axis;
  float k=dot(v,v),h=dot(w,v),disc=h*h-k*(dot(w,w)-radius*radius);
  if(disc<0.||k<1e-6)return;
  float d=(-h-sqrt(disc))/k,y=dot(q+rd*d,axis);
  if(y>0.&&y<len)surface(d,normalize(w+v*d),paint,.63,.26,0.);
 }
 vec3 studioEnv(vec3 d,float blur){
  vec3 env=mix(vec3(.018,.024,.068),vec3(.40,.48,.85),smoothstep(-.22,.87,d.y));
  env+=vec3(3.8,3.3,3.1)*pow(max(0.,dot(d,normalize(vec3(-.85,.7,.16)))),mix(90.,5.,blur))*(1.-blur);
  env+=vec3(.74,1.8,3.2)*pow(max(0.,dot(d,normalize(vec3(.82,.3,-.64)))),mix(64.,4.,blur))*(1.-blur);
  env+=vec3(.45,.24,.87)*exp(-abs(d.y-.17)*mix(95.,5.,blur))*(1.-blur);
  return env;
 }
 float sphereVisibility(vec3 pos,vec3 o,float r){
  vec3 v=o-pos;float t=dot(v,source);
  if(t<.001)return 1.;
  float penumbra=.002+softness*t;
  return smoothstep(-penumbra,penumbra,length(v-source*t)-r);
 }
 float visibility(vec3 pos){
  if(scene==0)return min(sphereVisibility(pos,vec3(0.,.86,0.),.86),min(sphereVisibility(pos,vec3(-1.23,.42,.65),.42),sphereVisibility(pos,vec3(1.31,.55,-.21),.55)));
  if(scene==1)return sphereVisibility(pos,vec3(0.,1.05,0.),1.05);
  float vis=1.;
  for(int i=0;i<7;i++){float f=float(i)/6.;
   vis=min(vis,min(sphereVisibility(pos,mix(A,B,f),.11),sphereVisibility(pos,mix(B,C,f),.10)));
  }
  return vis;
 }
 vec3 shade(vec3 pos){
  vec3 V=-rd,L=source,H=normalize(V+L),R=reflect(rd,N);
  float nv=max(.001,dot(N,V)),nl=max(.0,dot(N,L)),nh=max(.0,dot(N,H)),vh=max(.0,dot(V,H));
  vec3 f0=mix(vec3(.04),base,metal),f=f0+(1.-f0)*pow(1.-vh,5.);
  float a=max(.0025,rough*rough);float a2=a*a;
  float denom=nh*nh*(a2-1.)+1.;
  float D=a2/max(.0000001,PI*denom*denom);
  float k=(rough+1.)*(rough+1.)*.125;
  float G=(nv/(nv*(1.-k)+k))*(nl/(nl*(1.-k)+k));
  vec3 diffuse=base*(1.-metal)*(1.-f)/PI;
  vec3 spec=D*G*f/max(.0001,4.*nv*nl);
  vec3 direct=(diffuse+spec)*nl*rgb*strength*visibility(pos+N*.004);
  vec3 ambient=sky*(base*(1.-metal)*(.14+.11*N.y)+studioEnv(R,rough)*(f0+(1.-f0)*pow(1.-nv,5.))*(1.-rough*.6));
  return direct+ambient+base*lit;
 }
 void main(){
  ro=eye;rd=normalize(forward+right*coord.x*.6+up*coord.y*.4);
  nearest=100.;
  const vec3 aqua=vec3(.08,.88,.93),orange=vec3(1.,.42,.055),violet=vec3(.34,.20,.9);
  if(scene==0){
   sphere(vec3(0.,.86,0.),.86,vec3(.73,.69,.9),.06,.49,0.);
   sphere(vec3(-1.23,.42,.65),.42,orange,.72,.27,0.);
   sphere(vec3(1.31,.55,-.21),.55,aqua,.45,.34,0.);
  }else if(scene==1){
    vec3 paint=mix(vec3(.8,.22,.06),vec3(.06,.46,.85),params.z);
    sphere(vec3(0.,1.05,0.),1.05,paint,params.y,params.x,0.);
  }else{
   limb(A,B,.115,vec3(.49,.61,.92));limb(B,C,.098,aqua);
   limb(mix(A,B,.35),mix(A,B,.42),.121,orange);
   limb(mix(B,C,.7),mix(B,C,.75),.103,orange);
   sphere(A,.19,violet,.45,.2,.15);sphere(B,.162,vec3(.63,.73,.98),.64,.18,.05);
   sphere(C,.136,aqua,.5,.25,.42);
   limb(vec3(A.x,0.,A.z),A,.045,vec3(.32,.29,.6));
   vec3 to=target-ro;float d=dot(to,rd),dist=length(to-rd*d);
   if(params.z>.5&&abs(dist-.218)<.015)surface(d,-rd,orange,.0,.44,2.);
   if(params.z>.5)sphere(target,.055,orange,0.,.32,2.);
  }
  float plane=rd.y<-.00001?-ro.y/rd.y:200.;
  vec3 color;
  if(plane<nearest){
   vec3 pos=ro+rd*plane;
   float r=length(pos.xz),edge=1.-smoothstep(2.17,2.19,r);
   vec2 q=abs(fract(pos.xz*1.8+.5)-.5);
   float grid=1.-smoothstep(.003,.016+plane*.002,min(q.x,q.y));
   vec3 floorColor=mix(vec3(.032,.047,.11),vec3(.17,.17,.34),edge)+vec3(.048)*grid;
   N=vec3(0.,1.,0.);base=floorColor;rough=.64;metal=.1;lit=.0;
   color=shade(pos);
   float contact=scene==0?min(r,min(length(pos.xz-vec2(-1.23,.65))*1.8,length(pos.xz-vec2(1.31,-.21))*1.6)):r;
   if(scene!=2)color*=.36+.64*smoothstep(0.,.75,contact);
   color+=vec3(.26,.19,.85)*exp(-abs(r-2.17)*88.);
   color=mix(color,vec3(.035,.046,.13),smoothstep(6.,18.,plane));
  }else if(nearest<100.)color=shade(ro+rd*nearest);
  else color=vec3(.035,.046,.13);
  color*=1.-.25*dot(coord,coord);
  color=max(color,vec3(0.));color=color/(1.+color);
  frag=vec4(pow(color,vec3(1./2.2)),1.);
 }`,
  );
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const slots = new Map();
  return (uniforms) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    for (const [name, value] of Object.entries(uniforms)) {
      if (!slots.has(name))
        slots.set(name, gl.getUniformLocation(program, name));
      const loc = slots.get(name);
      if (name === "scene") gl.uniform1i(loc, value);
      else if (Array.isArray(value)) gl.uniform3fv(loc, value);
      else gl.uniform1f(loc, value);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
