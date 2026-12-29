function benthicSoftware(name: string, notes: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.benthicsoftware.com/downloads.html',
			regex: new RegExp(String.raw`apps\/${name}(?<version>\d+)_32bit\.exe`, 'i'),
		},
		version: {
			source: 'product',
		},
		urls: [
			`https://www.benthicsoftware.com/apps/${name}{version}_32bit.exe`,
			`https://www.benthicsoftware.com/apps/${name}{version}_64bit.exe`,
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.benthicsoftware.com/${notes}.html`,
		},
	});
}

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
	'BenthicSoftware.Golden.7': benthicSoftware('golden7setup', 'golden'),
	'BenthicSoftware.GoldSqall.1': benthicSoftware('goldsqallsetup', 'goldsqall'),
	'BenthicSoftware.ImpExpPro.1': benthicSoftware('impexpprosetup', 'impexppro'),
	'BenthicSoftware.PLEdit.6': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.benthicsoftware.com/downloads.html',
			regex: /PLEdit 6\.x[\s\S]*?apps\/pleditsetup(?<version>\d+)\.exe/i,
		},
		version: {
			source: 'product',
		},
		urls: [
			'https://www.benthicsoftware.com/apps/pleditsetup{version}.exe',
			'https://www.benthicsoftware.com/apps/pledit64setup{version}.exe',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.benthicsoftware.com/pledit.html',
		},
	}),
};
