export default {
	'BenthicSoftware.Golden.6': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.benthicsoftware.com/downloads.html',
			regex: /Golden 6\.x[\s\S]*?apps\/goldensetup(?<version>\d+)\.exe/i,
		},
		version: {
			source: 'product',
		},
		urls: [
			'https://www.benthicsoftware.com/apps/goldensetup{version}.exe',
			'https://www.benthicsoftware.com/apps/golden64setup{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.benthicsoftware.com/golden.html',
		},
	}),
	'BenthicSoftware.Golden.7': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.benthicsoftware.com/downloads.html',
			regex: /apps\/golden7setup(?<version>\d+)_32bit\.exe/i,
		},
		version: {
			source: 'product',
		},
		urls: [
			'https://www.benthicsoftware.com/apps/golden7setup{version}_32bit.exe',
			'https://www.benthicsoftware.com/apps/golden7setup{version}_64bit.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.benthicsoftware.com/golden.html',
		},
	}),
};
