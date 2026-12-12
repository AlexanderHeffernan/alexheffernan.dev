import {
	BackSide,
	DoubleSide,
	Mesh,
	PlaneGeometry,
	Scene,
	ShaderMaterial,
	SphereGeometry,
	Vector2
} from 'three';
import { Model } from './model.ts';

const noise = `
float hash(vec2 p) {
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float noise(vec2 p) {
 vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}`;

export function coast(world: Scene, paint: ShaderMaterial, outside: boolean) {
	const uniforms = {
		night: paint.uniforms.night,
		time: { value: 0 },
		sun: { value: outside ? new Vector2(0.326, -0.204) : new Vector2(-0.018, -0.068) }
	};
	const vertexShader = `varying vec3 p;
 void main(){p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
	const header = `uniform float night,time; uniform vec2 sun; varying vec3 p; ${noise}`;
	const sky = new ShaderMaterial({
		uniforms,
		side: BackSide,
		vertexShader,
		fragmentShader:
			header +
			`
 void main(){
  vec2 uv=p.xy/max(p.z,1.); vec2 d=uv-sun;
  float r=length(d), h=smoothstep(-.29,.065,d.y);
  vec3 warm=mix(vec3(.026,.025,.103),vec3(.89,.23,.39),h);
  warm=mix(warm,vec3(1.,.59,.32),smoothstep(-.08,.07,d.y));
  vec3 cold=mix(vec3(.017,.026,.106),vec3(.24,.34,.83),h);
  vec3 sky=mix(warm,cold,night);
  vec3 light=mix(vec3(1.,.53,.19),vec3(.33,.68,1.),night);
  sky+=light*(.83*exp(-r*9.)+.46*exp(-r*23.));
  vec2 stars=uv*69.;float seed=hash(floor(stars));
  vec2 star=fract(stars)-.5;
  sky+=smoothstep(.937,1.,seed)*exp(-dot(star,star)*245.)*(.64+.36*sin(time*2.+seed*895.))*(.22+night)*(1.-h*h);
  vec2 q=vec2(uv.x*6.+time*.009,(d.y+d.x*d.x*.34)*52.);
  float wind=noise(q)+.41*noise(q*2.3)+.17*noise(q*5.);
  float cloud=smoothstep(.86,1.23,wind)*smoothstep(.04,.18,r);
  sky=mix(sky,sky*.49+light*.09,cloud*.76);
  sky+=light*.44*exp(-abs(wind-.87)*29.)*smoothstep(.04,.18,r)*h;
  gl_FragColor=vec4(sky,1.);
 }`
	});
	world.add(new Mesh(new SphereGeometry(8100, 48, 32), sky));
	const orb = new Mesh(
		new SphereGeometry(390, 64, 40),
		new ShaderMaterial({
			uniforms,
			vertexShader,
			fragmentShader:
				header +
				`
 void main(){
  vec3 n=normalize(p); float rock=noise(n.xy*5.)+.4*noise(n.xy*17.)+.15*noise(n.xy*35.);
  vec3 moon=vec3(.75,.93,1.)-vec3(.29,.19,.04)*smoothstep(.72,1.,rock)+.23*pow(1.-abs(n.z),3.);
  gl_FragColor=vec4(mix(vec3(1.,.99,.77)-vec3(0.,.07,.19)*n.y,moon,night),1.);
 }`
		})
	);
	orb.position.set(uniforms.sun.value.x * 7000, uniforms.sun.value.y * 7000, 7000);
	world.add(orb);

	// The sea and the foothills share a pitched horizon below the lookout.
	const pitch = outside ? 0.18 : 0.035;
	const water = new PlaneGeometry(13500, 4300, 110, 86).rotateX(Math.PI / 2).translate(0, 400, 5650);
	const quay = new Model();
	quay.box([0, 1040 - pitch * 4290, 4330], [13500, 760, 85], [0x392342, 0x171832]);
	for (let i = 0; i < 97; i++) {
		const x = i * 93 - 2700,
			y = 647 - pitch * 4290 - ((i * 71) % 64);
		quay.box([x, y + 65, 4290], [90, 208, 73], [0x552b47, 0x252147]);
		quay.box([x, y - 39, 4290], [91, 4, 76], [0xeb846b, 0x7784bb]);
		for (let j = -1; j <= 1; j++)
			quay.box([x + j * 23, y - 22, 4252], [13, 9, 4], (i + j) % 4 ? 0x975575 : 0xffcb7b);
	}
	world.add(quay.mesh(paint));
	const sea = new ShaderMaterial({
		uniforms,
		side: DoubleSide,
		vertexShader: `uniform float time; varying vec3 p;
 void main(){p=position;p.y+=sin(p.x*.018+time)*1.8+cos(p.z*.04-time)*2.;
 p.y+=max(0.,5050.-p.z)*.31-${pitch}*p.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
		fragmentShader:
			header +
			`
 void main(){
  if(p.z<4275.) discard;
  vec2 q=p.xz*vec2(.009,.021); float wave=noise(q+vec2(time*.28,-time*.59))+.54*noise(q*2.6+time*.56);
  float dist=abs(p.x/p.z-sun.x+(wave-.77)*.146);
  float sparkle=exp(-dist*21.)*(.65+smoothstep(.65,.95,wave)*1.6);
  vec3 c=mix(vec3(.54,.22,.39),vec3(.064,.12,.33),night);
  c+=mix(vec3(1.,.51,.19),vec3(.28,.56,1.),night)*(.18*wave+.35*exp(-dist*6.)+sparkle);
  gl_FragColor=vec4(c,1.);
 }`
	});
	world.add(new Mesh(water, sea));
	for (let layer = 0; layer < 4; layer++) {
		const ridge = new PlaneGeometry(13000, 1150, 144, 12).rotateX(Math.PI / 2);
		const pos = ridge.attributes.position;
		for (let i = 0; i < pos.count; i++) {
			const x = pos.getX(i),
				depth = pos.getZ(i),
				z = 7000 - layer * 645 + depth;
			const u = x / z - uniforms.sun.value.x;
			const a = x * 0.002 + layer * 37;
			const edge = Math.min(1, Math.abs(u) * 3.4);
			const rise =
				(layer === 3 ? 910 * edge - 438 : 520 - 146 * layer + edge * 225) +
				65 * Math.sin(a) +
				36 * Math.sin(a * 2.3) +
				24 * Math.cos(a * 5.2 + depth * 0.012);
			const slope = Math.max(0, 1 - Math.abs(depth) / 570);
			pos.setY(i, 460 - pitch * z - Math.max(0, rise) * slope);
			pos.setZ(i, z);
		}
		const rock = new ShaderMaterial({
			side: DoubleSide,
			uniforms: { ...uniforms, layer: { value: layer } },
			vertexShader,
			fragmentShader:
				header +
				`uniform float layer;
  void main(){
   if(p.y+${pitch}*p.z>401.) discard;
   vec3 n=normalize(cross(dFdx(p),dFdy(p)));
   float glow=exp(-abs(p.x/p.z-sun.x)*5.);
   vec3 c=mix(vec3(.63,.24,.38),vec3(.085,.06,.19),layer*.32);
   c=mix(c,mix(vec3(.22,.26,.6),vec3(.05,.06,.19),layer*.32),night);
   c+=mix(vec3(.43,.25,.11),vec3(.17,.29,.49),night)*glow*(1.-layer*.24);
   c*=.95+.18*n.x+.12*n.y;
   if(layer>2.5){
    vec2 block=vec2(p.x*.019,(p.y+p.z*.18)*.034);
    float house=hash(floor(block));
    vec2 w=fract(block)-.5;
    if(house>.69 && abs(w.x)<.25 && abs(w.y)<.18) c+=vec3(1.,.63,.31)*(.46+.54*night);
   }
   gl_FragColor=vec4(c,1.);
  }`
		});
		world.add(new Mesh(ridge, rock));
	}
	const tree = new Model();
	for (let branch = 0; branch < 6; branch++) {
		const start = branch * 19,
			end = 345 + Math.sin(branch * 7) * 94;
		for (let i = 0; i <= 18; i++) {
			const t = i / 18,
				x = 1040 - end * t,
				y = -68 - start - 175 * t + Math.sin(t * 5 + branch) * 41,
				z = 1140 + branch * 37;
			tree.rock([x, y, z], [68, 50 - 32 * t, 45], 0x180f27, [0, 0, 0.47]);
			if (i < 10) continue;
			const a = i * 91 + branch * 45;
			const cx = x + Math.sin(a) * 34,
				cy = y + Math.cos(a) * 48;
			tree.rock([cx, cy, z], [120, 105, 98], i % 3 ? 0x17142c : 0x211836, [0, a, a]);
			for (let j = 0; j < 22; j++) {
				const angle = j * 2.4 + a,
					dx = Math.cos(angle),
					dy = Math.sin(angle);
				tree.rock(
					[cx + dx * 51, cy + dy * 46 + 9, z - 38 + 21 * Math.cos(j * 43)],
					[16, 48, 13],
					j % 4 ? 0x16142c : [0x42213c, 0x1f2546],
					[0, 0, angle - 1.57 + dx * 0.47]
				);
				if (j % 6 === 0)
					tree.rock([cx + dx * 56, cy + dy * 46, z - 50], [12, 8, 10], [0xda393f, 0x792148]);
			}
		}
	}
	const branches = tree.mesh(paint);
	if (outside) branches.position.set(95, -70, 0);
	else branches.position.set(-270, 105, 530);
	world.add(branches);
	const ferry = new Model();
	ferry.rock([0, -13, 0], [385, 63, 102], 0x211c39);
	ferry.box([0, -37, 0], [306, 8, 80], 0xffaa63);
	ferry.box([-12, -54, 0], [220, 30, 70], 0xffdfae);
	ferry.box([29, -79, 0], [103, 19, 56], 0xffdab1);
	ferry.box([-57, -84, 0], [29, 38, 35], 0x37233a);
	for (let i = 0; i < 11; i++)
		ferry.box([i * 18 - 102, -55, -36], [13, 13, 4], i % 3 ? 0x382341 : 0xffb85c);
	const boat = ferry.mesh(paint);
	world.add(boat);
	boat.position.set(0, 400 - pitch * 5050, 5050);
	return (time: number) => {
		uniforms.time.value = time;
		boat.position.x = 5050 * uniforms.sun.value.x + Math.sin(time * 0.05) * 620;
	};
}
