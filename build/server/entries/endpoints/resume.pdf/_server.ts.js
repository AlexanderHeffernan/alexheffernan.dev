import { dt as base64_decode, gt as assets, i as read_implementation, mt as text_encoder, r as manifest } from "../../../chunks/internal.js";
import { C as read_asset_missing, w as read_implementation_missing } from "../../../chunks/server-errors.js";
import "../../../chunks/exports.js";
import "../../../chunks/remote.js";
// node_modules/@sveltejs/kit/src/runtime/app/server/index.js
/**
* Read the contents of an imported asset from the filesystem
* @example
* ```js
* import { read } from '$app/server';
* import somefile from './somefile.txt';
*
* const asset = read(somefile);
* const text = await asset.text();
* ```
* @param {string} asset
* @returns {Response}
* @since 2.4.0
*/
function read(asset) {
	if (!read_implementation) read_implementation_missing();
	const match = /^data:([^;,]+)?(;base64)?,/.exec(asset);
	if (match) {
		const type = match[1] ?? "application/octet-stream";
		const data = asset.slice(match[0].length);
		if (match[2] !== void 0) {
			const decoded = base64_decode(data);
			return new Response(decoded, { headers: {
				"Content-Length": decoded.byteLength.toString(),
				"Content-Type": type
			} });
		}
		const decoded = text_encoder.encode(decodeURIComponent(data));
		return new Response(decoded, { headers: {
			"Content-Length": decoded.byteLength.toString(),
			"Content-Type": type
		} });
	}
	const pathname = asset.replace(/[?#].*$/, "");
	const file = decodeURIComponent(pathname.slice(assets.length + 1));
	if (file in manifest.server_assets) {
		const length = manifest.server_assets[file];
		const type = manifest.mime_types[file.slice(file.lastIndexOf("."))];
		return new Response(read_implementation(file), { headers: {
			"Content-Length": "" + length,
			"Content-Type": type
		} });
	}
	read_asset_missing({ file });
}
// content/resume.pdf?url
var resume_default = "/_app/immutable/assets/resume.D0gfZzx4.pdf";
// src/routes/resume.pdf/+server.ts
var GET = () => new Response(read(resume_default).body, { headers: {
	"content-type": "application/pdf",
	"cache-control": "no-store"
} });
export { GET };

//# sourceMappingURL=_server.ts.js.map