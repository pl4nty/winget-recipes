export default {
	'Agisoft.Metashape.Professional': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.agisoft.com/downloads/installer/',
			regex: /download\.agisoft\.com\/metashape-pro_(?<version>\d+_\d+_\d+)_x64\.msi/i,
		},
		version: '{version|_|.}',
		urls: [
			'https://download.agisoft.com/metashape-pro_{version}_x64.msi',
			'https://download.agisoft.com/metashape-pro_{version}_x86.msi',
			'https://download.agisoft.com/metashape-pro_{version}_arm64.msi',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.agisoft.com/pdf/metashape_changelog.pdf',
		},
	}),
	'Agisoft.Metashape.Standard': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.agisoft.com/downloads/installer/',
			regex: /download\.agisoft\.com\/metashape_(\d+_\d+_\d+)_x64\.msi/i,
		},
		version: '{version|_|.}',
		urls: [
			'https://download.agisoft.com/metashape_{version}_x64.msi',
			'https://download.agisoft.com/metashape_{version}_x86.msi',
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.agisoft.com/pdf/metashape_changelog.pdf',
		},
	}),
	'Agisoft.TextureDeLighter': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.agisoft.com/downloads/installer/',
			regex: /download\.agisoft\.com\/delighter_(\d+_\d+_\d+)_x64\.msi/i,
		},
		version: '{version|_|.}',
		urls: ['https://download.agisoft.com/delighter_{version}_x64.msi'],
	}),
};
