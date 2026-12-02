import { defineShard } from 'anthelion';

const api = 'https://rdc.adobe.io/reader/products?lang=mui&site=otherversions&os=Windows%2011&api_key=dc-get-adobereader-cdn';

export default defineShard(async () => {
	const { products } = (await fetch(api, { headers: { Accept: 'application/json' } }).then((response) => response.json())) as {
		products: { reader: { displayName: string; version: string }[] };
	};
	const versions = products.reader
		.filter((entry) => /MUI for Windows-64bit/i.test(entry.displayName) && /^\d+\.\d+\.\d+$/.test(entry.version))
		.map((entry) => entry.version);
	const key = (value: string) => value.split('.').map(Number);
	const version = versions.sort((a, b) => {
		const [x, y] = [key(a), key(b)];
		return y[0]! - x[0]! || y[1]! - x[1]! || y[2]! - x[2]!;
	})[0];
	if (!version) throw new Error('No 64-bit Reader version found');
	const build = version.replaceAll('.', '');

	return {
		version,
		urls: () => [`https://ardownload3.adobe.com/pub/adobe/acrobat/win/AcrobatDC/${build}/AcroRdrDCx64${build}_MUI.exe`],
		releaseNotes: { releaseNotesUrl: 'https://www.adobe.com/devnet-docs/acrobatetk/tools/ReleaseNotesDC/index.html' },
	};
});
