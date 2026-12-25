import { defineShard } from 'anthelion';
import { match } from 'anthelion/helpers';

const url = 'https://dl1.wl-std.ir/Indi%20Necha%20Setup.exe';

// The Inno Setup stub at the start of the installer has no FileVersion, only a two-part ProductVersion
// (1.0) that winget-pkgs files with four parts (1.0.0.0).
export default defineShard(async () => {
	const response = await fetch(url, { headers: { Range: 'bytes=0-1048575' } });
	if (!response.ok) throw new Error(`${url} returned ${response.status}`);
	const state = response.headers.get('last-modified');
	if (!state) throw new Error('No Last-Modified header found');
	const {
		captures: { product },
	} = match(
		Buffer.from(await response.arrayBuffer()).toString('utf16le'),
		/ProductVersion\0+(?<product>\d+(?:\.\d+)*)/,
		'No ProductVersion in the installer',
	);
	const parts = product.split('.');

	return {
		version: [...parts, '0', '0', '0'].slice(0, Math.max(4, parts.length)).join('.'),
		urls: () => [{ url, architecture: 'x64' as const }],
		state,
		replace: true,
	};
});
