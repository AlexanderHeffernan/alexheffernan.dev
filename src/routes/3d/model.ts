import {
	BoxGeometry,
	BufferGeometry,
	CylinderGeometry,
	Float32BufferAttribute,
	IcosahedronGeometry,
	Mesh,
	ShaderMaterial,
	SphereGeometry
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Coordinates follow the illustration: right, down, away from the viewer.
type Point = [number, number, number];
type Paint = number | [sunset: number, moonlight: number];
const cube = new BoxGeometry().toNonIndexed();
const sphere = new SphereGeometry(0.5, 16, 12).toNonIndexed();
const stone = new IcosahedronGeometry(0.5, 0);
const cylinder = new CylinderGeometry(0.5, 0.5, 1, 24).toNonIndexed();

export function paint(outside: boolean) {
	return new ShaderMaterial({
		defines: outside ? { HARBOUR: 1 } : {},
		uniforms: { night: { value: 0 }, carriage: { value: 0 } },
		vertexShader: `
			attribute vec3 sunset, moonlight;
			uniform float night;
			varying vec3 ink, local;
			void main() {
				local = position;
				vec3 n = normalize(normalMatrix * normal);
				vec4 p = modelViewMatrix * vec4(position, 1.);
				vec3 eye = normalize(-p.xyz);
				vec3 light = normalize(vec3(-.36,.74,-.57));
				float rim = pow(1.-max(0.,dot(n,eye)),3.);
				float bevel = pow(max(0.,dot(n,normalize(eye+light))),18.);
				vec3 glow = mix(vec3(1.,.49,.24),vec3(.39,.62,1.),night);
				vec3 base = mix(sunset,moonlight,night);
				ink = base*(.93+.19*n.y+.19*n.x) + glow*(.35*bevel+.15*rim*max(0.,dot(n,light)));
				gl_Position = projectionMatrix * p;
			}`,
		fragmentShader: `
			varying vec3 ink, local;
			uniform float night, carriage;
			float shadow(vec2 centre, vec2 size) {
				vec2 d=(local.xz-centre)/size;
				return exp(-dot(d,d)*1.6);
			}
			void main() {
				vec3 c=ink;
				vec3 sun=mix(vec3(1.,.5,.18), vec3(.34,.52,1.),night);
				#ifdef HARBOUR
					if(abs(local.x)<80. && local.z<610. && local.y<195.) {
						// Reflected sky along the roof and the warm light inside each carriage window.
						c*=1.-.42*smoothstep(104.,185.,local.y);
						c+=vec3(.48,.19,.08)*exp(-abs(local.y-39.)*.062);
						if (local.z<0.) {
							float d=min(length(local.xy-vec2(0,128)),length(vec2(abs(local.x)-54.,local.y-156.))*1.45);
							c+=vec3(1.2,.94,.43)*exp(-.102*d);
						}
					} else if(local.z>3400.) {
						c=mix(c,vec3(.08,.065,.18),.62*smoothstep(-100.,185.,local.y));
						c+=.14*sun*exp(-abs(local.y+82.)*.014);
					} else {
						c*=1.-.66*shadow(vec2(490.,carriage+250.),vec2(132.,435.));
						c=mix(c,vec3(.036,.034,.11),.45*(1.-smoothstep(300.,2100.,local.z)));
					}
				#else
					if (local.y>259.5 && local.y<260.5) {
						float pane=abs(fract((local.x+.16*local.z)/184.)-.5);
						float light=smoothstep(.12,.21,pane)*smoothstep(560.,1060.,local.z);
						float grain=sin(local.z*1.7+sin(local.x*.05+local.z)*.5);
						c=c*(.61+grain*.038)+sun*(.59*light+.13);
						float shade=shadow(vec2(30,873),vec2(188,71))+shadow(vec2(-250,858),vec2(116,75))
							+shadow(vec2(241,824),vec2(50,96))+shadow(vec2(270,678),vec2(65,78))
							+shadow(vec2(-303,714),vec2(59,75))+shadow(vec2(18,762),vec2(100,78));
						c*=1.-.84*min(shade,1.);
					} else if(local.y<240. && local.z>787. && local.x<211.) {
						c+=sun*.09*pow(max(0.,cos(local.x*.019)),5.);
					}
				#endif
				gl_FragColor=vec4(c,1.);
			}`
	});
}

// Bake each rigid assembly into a single draw call, including the window lights and keycaps.
export class Model {
	private parts: BufferGeometry[] = [];
	private add(
		shape: BufferGeometry,
		pos: Point,
		size: Point,
		color: Paint,
		rotation: Point = [0, 0, 0]
	) {
		const g = shape
			.clone()
			.scale(...size)
			.rotateX(rotation[0])
			.rotateY(rotation[1])
			.rotateZ(rotation[2])
			.translate(...pos);
		g.deleteAttribute('uv');
		const [day, night] = typeof color === 'number' ? [color, color] : color;
		for (const [name, hex] of [
			['sunset', day],
			['moonlight', night]
		] as const) {
			const values = new Float32BufferAttribute(g.attributes.position.count * 3, 3);
			for (let i = 0; i < values.count; i++)
				values.setXYZ(i, (hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
			g.setAttribute(name, values);
		}
		this.parts.push(g);
	}
	box(pos: Point, size: Point, color: Paint, radius = 0, rotation?: Point) {
		if (radius) this.add(new RoundedBoxGeometry(...size, 1, radius), pos, [1, 1, 1], color, rotation);
		else this.add(cube, pos, size, color, rotation);
	}
	oval(pos: Point, size: Point, color: Paint, rotation?: Point) {
		this.add(sphere, pos, size, color, rotation);
	}
	rock(pos: Point, size: Point, color: Paint, rotation?: Point) {
		this.add(stone, pos, size, color, rotation);
	}
	drum(pos: Point, size: Point, color: Paint, sideways = false) {
		this.add(cylinder, pos, size, color, sideways ? [Math.PI / 2, 0, 0] : undefined);
	}
	mesh(material: ShaderMaterial) {
		const mesh = new Mesh(mergeGeometries(this.parts), material);
		this.parts = [];
		return mesh;
	}
}
