import type { ShaderMaterial } from 'three';
import { Model } from './model.ts';

const dark = 0x141324;
const metal: [number, number] = [0x68415b, 0x464872];
const edge: [number, number] = [0xffad74, 0x82a5fa];

function display(m: Model, x: number, y: number, z: number, wide: boolean) {
	const width = wide ? 351 : 196;
	const height = wide ? 143 : 122;
	const curve = wide ? 0.001 : 0;
	const tilt = wide ? 0 : 0.35;
	// All editor details follow the glass surface, including highlights on the bezel.
	function strip(
		u: number,
		v: number,
		w: number,
		h: number,
		depth: number,
		color: number | [number, number],
		thickness = 1
	) {
		m.box(
			[x + u * Math.cos(tilt), y + v, z + u * Math.sin(tilt) - curve * u * u - depth],
			[w, h, thickness],
			color,
			0,
			[0, 2 * curve * u - tilt, 0]
		);
	}
	m.box([x, 226, z + 16], [16, 80, 17], dark, 4);
	m.box([x, 255, z + 12], [107, 9, 65], metal, 4);
	m.box([x, 251, z + 12], [104, 3, 62], dark, 1);
	const panels = wide ? 24 : 1;
	for (let i = 0; i < panels; i++) {
		const u = width * ((i + 0.5) / panels - 0.5);
		strip(u, 0, width / panels + 1, height, 0, 0x090919, 10);
		strip(u, 0, width / panels + 0.3, height - 11, 5, 0x1a1a33);
		strip(u, -height / 2 + 1, width / panels + 0.3, 1.2, 5, edge);
		strip(u, -height / 2 + 11, width / panels + 0.3, 10, 6, 0x29243c);
		strip(u, height / 2 - 7, width / panels + 0.3, 2, 6, 0x65517a);
	}
	for (const side of [-1, 1]) strip(side * (width / 2 - 2), 0, 5, height, 6, 0x090919, 3);
	for (let i = 0; i < 3; i++)
		strip(11 - width / 2 + i * 6, 11 - height / 2, 3, 3, 7, [0xff7057, 0xffbd58, 0x4ec694][i]);
	const ink = [0xa5c8fa, 0xf6a574, 0xe987b6, 0x89b0ff, 0x72e0cb, 0xf3d4a3];
	for (let col = 0; col < (wide ? 3 : 2); col++) {
		const left = col === 0 ? 9 : 58 + (col - 1) * 139;
		strip(left - width / 2 - 3, 4, 1, height - 24, 6.5, 0x564463);
		for (let row = 0; row < (wide ? 19 : 15); row++) {
			if (col && row % 7 === 5) continue;
			let pos = left + (col ? [0, 8, 16, 8, 8, 0, 0][row % 7] : (row % 3) * 2);
			const n = row * 47 + col * 71 + x;
			for (let token = 0; token < (col ? 2 + Math.abs(n % 5) : 2); token++) {
				const len = col ? 5 + Math.abs((n * 11 + token * 7) % 19) : token ? 14 + ((row * 11) % 17) : 3;
				if (pos + len > Math.min(left + 127, width - 10)) break;
				strip(
					pos + len / 2 - width / 2,
					22 - height / 2 + row * 5.8,
					len,
					1.95,
					7,
					col || !token ? ink[Math.abs((n + token) % 6)] : 0x90869e
				);
				pos += len + 3;
			}
		}
	}
}

export function desk(material: ShaderMaterial) {
	const m = new Model();
	// Recessed window and timber reveals behind the monitors.
	m.box([0, 457, 1140], [1800, 600, 78], dark);
	m.box([0, 156, 1104], [894, 18, 124], metal, 3);
	m.box([0, 146, 1104], [894, 3, 124], edge);
	m.box([0, -335, 1140], [1800, 220, 78], dark);
	m.box([0, -175, 1140], [880, 9, 35], dark);
	m.box([0, -170, 1140], [880, 2, 35], edge);
	for (const s of [-1, 1]) {
		m.box([s * 642, 0, 1140], [425, 770, 85], dark);
		for (const x of [195, 424]) {
			m.box([s * x, -40, 1122], [22, 380, 64], dark, 2);
			m.box([s * (x - 11), -40, 1123], [3, 380, 61], metal);
			m.box([s * (x + 7), -40, 1089], [3, 380, 2], metal);
		}
	}
	m.box([0, 271, 794], [850, 22, 480], [0x864257, 0x33325b], 5);
	m.box([0, 266, 554], [836, 2, 1], edge);
	display(m, -247, 143, 874, false);
	display(m, 30, 144, 910, true);
	// Stitched mat, staggered key rows and a sculpted mouse.
	m.box([7, 257, 648], [301, 5, 155], metal, 2);
	m.box([7, 255, 648], [297, 3, 151], dark, 1);
	m.box([-33, 249, 636], [172, 10, 73], metal, 4);
	m.box([-33, 244, 636], [170, 4, 71], 0x191329, 2);
	for (let row = 0; row < 6; row++) {
		let x = -115;
		const keys =
			row === 0
				? [14, 14, 14, 63, 14, 14, 14, 14]
				: [10 + (row % 3) * 3, ...Array(12).fill(10), 31 - (row % 3) * 3];
		for (const [i, w] of keys.entries()) {
			const color =
				row === 5 && !i
					? 0xff613a
					: row === 0 || row === 5 || !i || i === keys.length - 1
						? 0x665270
						: 0xdfb6a4;
			m.box([x + w / 2, 239, 609 + row * 10.8], [w - 1, 6, 9.6], color, 1.4);
			if (w < 25) m.box([x + w / 2, 235.8, 610 + row * 10.8], [2, 0.35, 1.3], 0x483246);
			x += w;
		}
	}
	m.oval([98, 252, 639], [42, 30, 68], 0x43334b);
	m.oval([98, 239, 652], [5, 7, 14], dark);
	m.box([98, 241, 661], [0.9, 3, 12], dark, 0, [-0.4, 0, 0]);
	// Notebook, spine and ink marks.
	m.box([22, 255, 782], [134, 8, 102], 0x412132, 3);
	for (const s of [-1, 1]) {
		m.box([22 + s * 32, 249, 782], [63, 5, 97], [0xffcf92, 0x9bace2], 2);
		for (let i = 0; i < (s === 1 ? 5 : 8); i++)
			for (let j = 0; j < 4 - (i % 2); j++) {
				m.box(
					[22 + s * 32 - 20 + j * 12, 246, 819 - i * 9 + Math.sin(i * 31 + j)],
					[4 + ((i * 7 + j * 3) % 8), 0.4, 1.2],
					0x814254,
					0,
					[0, 0.08 * Math.cos(i + j), 0]
				);
			}
	}
	m.box([115, 256, 781], [5, 5, 80], dark, 2, [0, 0.33, 0]);
	// Closed laptop in a narrow upright stand. The front of the lid faces left.
	m.box([233, 256, 847], [39, 7, 131], dark, 3, [0, -0.26, 0]);
	m.box([233, 196, 847], [12, 119, 138], [0xd99077, 0x7283b1], 5, [0, -0.26, 0]);
	m.oval([226, 189, 845], [3, 14, 17], dark, [0, -0.26, 0]);
	m.oval([226, 179, 846], [2, 5, 7], dark, [0.5, -0.26, 0]);
	for (const s of [-1, 1])
		m.box([233 + s * 12, 242, 847 + s * 3], [8, 22, 91], 0x20192e, 3, [0, -0.26, 0]);
	m.drum([296, 196, 881], [46, 126, 46], dark);
	m.oval([296, 134, 881], [46, 30, 46], dark);
	m.drum([296, 119, 881], [31, 21, 31], metal);
	m.drum([296, 126, 881], [33, 2, 33], edge);
	m.box([296, 104, 881], [22, 14, 5], dark, 2);
	m.drum([263, 257, 702], [81, 5, 81], metal);
	m.drum([263, 214, 702], [57, 82, 57], 0x231c35);
	m.drum([263, 173, 702], [58, 3, 58], edge);
	m.drum([263, 171, 702], [52, 1, 52], 0x251423);
	m.drum([-289, 237, 740], [57, 46, 57], dark);
	m.drum([-289, 215, 740], [60, 4, 60], metal);
	for (let i = 0; i < 26; i++) {
		const a = i * 2.4;
		m.rock(
			[-289 + Math.cos(a) * 18, 191 - (i % 4) * 5, 740 + Math.sin(a) * 18],
			[16, 84, 12],
			i % 2 ? 0x39655c : 0x354059,
			[-Math.sin(a) * 0.83, 0, Math.cos(a) * 0.83]
		);
	}
	return m.mesh(material);
}
