function paludour(page: string, name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.paludour.net/${page}.html`,
			regex: new RegExp(String.raw`href="${name}(\d+)\.exe"`, 'i'),
		},
		version: {
			source: 'display',
		},
		urls: [`https://www.paludour.net/${name}{version}.exe`],
	});
}

export default {
	'Paludour.Barcode2Win': paludour('Barcode2Win', 'Barcode2WinSetup'),
	'Paludour.Barcode2WinPro': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.paludour.net/Barcode2Win.html',
			regex: /Barcode2WinPro[\d.]*-x64\.exe<\/a> \(version (?<version>\d+\.\d+)/i,
		},
		version: '{version}.0',
		urls: ['https://www.paludour.net/Barcode2WinPro-x64.exe'],
	}),
	'Paludour.TenClips': paludour('TenClips', 'TenClipsSetup'),
};
