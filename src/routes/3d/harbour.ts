import type { Scene, ShaderMaterial } from 'three';
import { Model } from './model.ts';

const iron = 0x211832;
const copper: [number, number] = [0xffab71, 0x8796cc];
const metallic: [number, number] = [0x9f5a68, 0x515380];

function carriage() {
	const car = new Model();
	const red = 0xf12d34;
	const trim = 0xff8350;
	const glass: [number, number] = [0xf79860, 0xffae62];
	car.box([0, 174, 299], [124, 26, 574], 0x140f22, 6);
	car.box([0, 145, 300], [144, 50, 600], 0xaa1431, 7);
	car.box([0, 133, 300], [146, 35, 602], red, 5);
	car.box([0, 77, 300], [136, 86, 590], 0x381933, 5);
	car.box([0, 30, 300], [150, 25, 608], red, 11);
	car.box([0, 18, 300], [117, 10, 550], 0x9a2038, 5);
	car.box([0, 14, 300], [101, 6, 540], 0xf2513a, 3);
	for (const side of [-1, 1]) {
		const x = side * 71;
		car.box([x, 39, 300], [7, 7, 596], 0xffcb88, 2);
		car.box([x, 118, 300], [6, 4, 593], trim);
		car.box([x, 161, 300], [4, 2, 589], trim);
		for (let i = 0; i < 11; i++) {
			const z = 30 + 54 * i;
			car.box([side * 68, 78, z], [3, 65, 48], glass, 1);
			car.box([side * 70, 49, z], [2, 5, 48], 0xffdf97);
			car.box([side * 70, 78, z + 22], [2, 63, 2], 0x713144);
			car.box([side * 71, 80, z + 26], [4, 72, 3], 0xdf493a);
			car.box([side * 73, 139, z], [2, 22, 47], i % 4 === 1 ? 0xc21a2c : 0xe42a30);
			if (i % 4 === 1) {
				car.box([side * 74, 101, z], [2, 118, 3], 0x461c30);
				car.box([side * 75, 122, z + 8], [2, 13, 2], 0xffb576);
			} else if (i % 3 !== 2) {
				const y = 79 + ((i * 7) % 13);
				car.oval([side * 70, y, z], [7, 19, 21], 0x44203a);
				car.oval([side * 70, 108, z], [8, 120 - y, 34], 0x402037);
			}
			car.box([side * 71, 69, z - 8], [1, 43, 3], 0xffbc7e, 0, [0.39, 0, 0]);
		}
		for (const z of [44, 89, 506, 551]) car.drum([side * 55, 180, z], [23, 23, 15], iron, true);
	}
	// Inset cab windows, windscreen wipers and a pair of recessed running lights.
	car.box([0, 96, 2], [147, 142, 15], red, 7);
	car.box([0, 78, -5], [135, 84, 8], 0x33142c, 4);
	for (const side of [-1, 1]) {
		const x = side * 32;
		car.box([x, 78, -9], [59, 73, 3], glass, 1);
		car.box([x, 47, -11], [58, 7, 1], 0xffcd81);
		car.box([x, 71, -12], [59, 2, 1], 0x6b3041);
		car.box([x, 93, -13], [2, 39, 1], iron, 0, [0, 0, -0.38]);
		car.box([x - 6, 79, -14], [2, 29, 1], iron, 0, [0, 0, 0.22]);
		car.box([x, 62, -11], [8, 26, 1], 0xffca84, 0, [0, 0, 0.6]);
		car.box([side * 69, 94, -5], [2, 114, 2], trim);
		car.drum([side * 54, 156, -7], [16, 5, 16], 0x86112d, true);
		car.drum([side * 54, 156, -10], [11, 3, 11], 0xffbf54, true);
		car.drum([side * 54, 156, -12], [8, 2, 8], 0xfffbc7, true);
	}
	car.oval([38, 91, -11], [18, 21, 2], 0x492339);
	car.oval([38, 110, -11], [35, 19, 2], 0x492339);
	car.box([0, 144, -6], [130, 4, 2], 0xff8a4a);
	car.box([0, 173, -4], [140, 10, 16], iron, 4);
	for (const [z, d, c] of [
		[-9, 21, 0x6e1430],
		[-13, 15, 0xffab42],
		[-16, 11, 0xfffee9]
	])
		car.drum([0, 128, z], [d, 5, d], c, true);
	return car;
}

export function harbour(world: Scene, material: ShaderMaterial) {
	const hill = new Model();
	const centre = 490;
	hill.box([centre, 227, 1490], [229, 40, 2940], 0x291934);
	for (let z = 110; z < 2960; z += 62) hill.box([centre, 204, z], [190, 9, 19], 0x5d3543);
	for (const dx of [-53, -9, 9, 53]) {
		hill.box([centre + dx, 196, 1490], [7, 12, 2940], iron);
		hill.box([centre + dx, 189, 1490], [9, 3, 2940], copper);
	}
	for (const side of [-1, 1]) {
		const x = centre + side * 110;
		hill.box([x, 208, 1490], [11, 20, 2940], 0x78374a);
		for (const y of [155, 177, 198]) hill.box([x, y, 1490], [5, 4, 2940], copper);
		for (let z = 160; z < 2960; z += 148) hill.box([x, 181, z], [6, 59, 6], [0xc87662, 0x686595]);
	}
	// Waterfront towers sit behind the viaduct, with the lower roofs below the ferry.
	hill.box([1300, 840, 4200], [6400, 1460, 1600], [0x613050, 0x30224d]);
	for (const [u, top, w, z] of [
		[140, 390, 34, 4050],
		[202, 421, 39, 3700],
		[258, 398, 39, 3900],
		[306, 416, 35, 3450],
		[351, 366, 51, 3920],
		[395, 412, 34, 3670],
		[432, 434, 27, 3700],
		[510, 433, 43, 4210],
		[568, 422, 42, 4020],
		[632, 401, 28, 3600],
		[678, 413, 44, 3510],
		[733, 380, 43, 3930],
		[797, 398, 48, 3600],
		[862, 412, 51, 3520]
	]) {
		const scale = z / 1000;
		const x = (u - 175) * scale,
			y = (top - 430) * scale,
			width = w * scale;
		hill.box([x, y + 293, z + 65], [width, 586, 130], [0x522f56, 0x242347]);
		hill.box([x, y, z + 65], [width + 5, 6, 136], copper);
		hill.box([x - width * 0.1, y - 6, z + 40], [width * 0.55, 28, 71], [0x734263, 0x373659]);
		if (u === 351) {
			for (const s of [-1, 1]) {
				hill.box([x + s * width * 0.5, y + 242, z + 12], [45, 399, 97], iron);
				hill.box([x + s * width * 0.5, y + 42, z + 12], [48, 5, 101], copper);
				for (let j = 0; j < 13; j++)
					hill.box(
						[x + s * width * 0.5, y + 56 + j * 21, z - 38],
						[27, 8, 4],
						j % 4 === 0 ? 0xffbb74 : 0x865076
					);
			}
			hill.box([x, y - 34, z + 58], [110, 38, 68], iron);
			hill.box([x, y - 50, z + 58], [110, 4, 70], copper);
			hill.box([x, y - 81, z + 58], [4, 61, 4], iron);
			hill.oval([x, y - 112, z + 58], [11, 11, 11], 0xff6746);
		}
		const cols = Math.floor(w / (u % 3 === 0 ? 8 : 5));
		for (let j = 0; j < Math.min(20, Math.ceil((467 - top) / 5)); j++) {
			for (let i = 0; i < cols; i++) {
				const lit = (i * 71 + j * 31 + i * j * 13 + u) % 23;
				const window = lit < 4 ? 0xffb96b : j < 4 ? 0xd27770 : 0x81517a;
				hill.box(
					[x + width * ((i + 0.5) / cols - 0.5), y + 16 + j * 18, z - 2],
					[width / cols - 5, 10, 3],
					[window, lit < 8 ? 0xffc688 : 0x535983]
				);
			}
		}
		for (const side of [-1, 1])
			hill.box([x + side * (width / 2 - 2), y + 210, z - 4], [5, 420, 6], side < 0 ? iron : copper);
		if (u === 733 || u === 258)
			for (let i = 1; i < cols; i++)
				hill.box([x - width / 2 + (i * width) / cols, y + 180, z - 5], [4, 360, 6], metallic);
	}
	for (let i = 0; i < 34; i++) {
		const h = 93 + ((i * 53) % 139),
			x = 40 + i * 78,
			z = 3100 + ((i * 73) % 156);
		hill.box([x, 229 - h / 2, z], [76, h, 120], i % 3 ? 0x392349 : 0x241f40);
		hill.box([x, 229 - h, z], [79, 5, 125], metallic);
		for (let row = 0; row < 6; row++)
			for (let col = 0; col < 3; col++) {
				const lit = (i * 17 + col * 13 + row * 7) % 11;
				hill.box(
					[x + (col - 1) * 22, 244 - h + row * 18, z - 61],
					[16, 8, 3],
					lit < 2 ? [0xe48667, 0xffc789] : [0x60395b, 0x373960]
				);
			}
	}
	for (let z = 1500; z < 2960; z += 350) {
		hill.box([centre, 251, z], [245, 17, 48], iron);
		for (const side of [-1, 1]) hill.box([centre + side * 86, 345, z], [26, 180, 36], iron);
	}
	for (let i = 0; i < 45; i++)
		hill.rock(
			[310 + i * 8, 193 + ((i * 31) % 53), 2850 + ((i * 17) % 110)],
			[78, 118, 93],
			i % 3 ? 0x231734 : 0x322045,
			[i, 0, i]
		);
	// Layered cut-stone banks and the tree line framing the viaduct.
	for (const side of [-1, 1]) {
		const x = centre + side * 1010;
		hill.box([x, 810, 1740], [1770, 1080, 3300], 0x151329);
		for (let i = 0; i < 320; i++) {
			const z = 550 + ((i * 131) % 2770),
				off = (i * 97) % 1280,
				r = 63 + ((i * 37) % 94);
			const y = 263 + Math.sin(i * 77) * 32 + off * 0.04;
			hill.rock(
				[centre + side * (133 + r * 0.5 + off), y, z],
				[r, r * 1.24, r * 1.4],
				i % 4 === 0 ? [0x452142, 0x201b42] : [0x211534, 0x111332],
				[i, i * 0.5, 0]
			);
		}
	}
	for (const [x, y, z, r] of [
		[287, 260, 1930, 99],
		[196, 243, 1170, 126],
		[232, 247, 790, 89],
		[34, 238, 720, 117],
		[639, 217, 1070, 95],
		[846, 206, 1730, 117],
		[817, 235, 1250, 121]
	]) {
		for (let i = 0; i < 12; i++) {
			const a = i * 2.4,
				dx = Math.cos(a),
				dz = Math.sin(a),
				reach = r * (0.7 + 0.3 * Math.sin(i * 59));
			for (let j = 0; j < 13; j++) {
				const t = j / 12,
					len = reach * (0.06 + 0.24 * Math.sin(t * 3));
				const fx = x + dx * t * reach,
					fy = y - reach * (1.9 * t - 1.42 * t * t),
					fz = z + dz * t * reach;
				hill.rock([fx, fy, fz], [reach * 0.17, reach * 0.25, reach * 0.15], 0x110f27);
				for (const s of [-1, 1])
					hill.rock(
						[fx + s * dz * len * 0.38, fy + len * 0.26, fz - s * dx * len * 0.38],
						[reach * 0.09, len * 1.45, reach * 0.075],
						i % 3 ? 0x14132b : 0x282043,
						[s * dx * 0.86, a * 0.1, s * dz * 0.86]
					);
			}
		}
	}
	world.add(hill.mesh(material));
	const train = carriage().mesh(material);
	train.position.x = centre;
	world.add(train);
	return train;
}
