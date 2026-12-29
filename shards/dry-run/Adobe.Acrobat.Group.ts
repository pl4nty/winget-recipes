const api =
	'https://rdc.adobe.io/reader/products?lang=mui&site=otherversions&os=Windows%2011&api_key=dc-get-adobereader-cdn';

export default {
	'Adobe.Acrobat.Pro': defineShard({
		strategy: 'json',
		json: {
			url: 'https://rdc.adobe.io/reader/products?lang=en&site=enterprise&os=Windows%2011&api_key=dc-get-adobereader-cdn',
			path: 'products.reader.0.version',
		},
		urls: [
			'https://trials.adobe.com/AdobeProducts/APRO/Acrobat_HelpX/win32/Acrobat_DC_Web_x64_WWMUI.zip',
		],
	}),
	'Adobe.Acrobat.Reader.32-bit': defineShard({
		strategy: async () => {
			const { products } = (await fetch(api, { headers: { Accept: 'application/json' } }).then(
				(response) => response.json(),
			)) as {
				products: { reader: { displayName: string; version: string }[] };
			};
			const versions = products.reader
				.filter(
					(entry) =>
						/MUI for Windows-32bit/i.test(entry.displayName) &&
						/^\d+\.\d+\.\d+$/.test(entry.version),
				)
				.map((entry) => entry.version);
			const key = (value: string) => value.split('.').map(Number);
			const version = versions.sort((a, b) => {
				const [x, y] = [key(a), key(b)];
				return y[0]! - x[0]! || y[1]! - x[1]! || y[2]! - x[2]!;
			})[0];
			if (!version) throw new Error('No 32-bit Reader version found');
			const build = version.replaceAll('.', '');

			return { version, data: { build } };
		},
		urls: ({ data: { build } }) => [
			`https://ardownload3.adobe.com/pub/adobe/reader/win/AcrobatDC/${build}/AcroRdrDC${build}_MUI.exe`,
		],
		releaseNotes: {
			releaseNotesUrl:
				'https://www.adobe.com/devnet-docs/acrobatetk/tools/ReleaseNotesDC/index.html',
		},
	}),
};
