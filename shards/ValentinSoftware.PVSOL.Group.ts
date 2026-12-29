export default {
	'ValentinSoftware.PVSOL.2026': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://valentin-software.com/en/products/pvsol/',
			regex: /PV\*SOL 2026 Release (\d+)/i,
		},
		version: '2026.{version}',
		urls: ['https://downloads.valentin.de/pvsol/setup_pvsol_2026_{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://valentin-software.com/en/products/pvsol/#release-notes',
		},
	}),
	'ValentinSoftware.PVSOL.Premium.2026': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://valentin-software.com/en/products/pvsol-premium/',
			regex:
				/<h4 class="title">Release Notes<\/h4>[\s\S]*?PV\*SOL premium 2026 Release (?<version>\d+)<\/div>/i,
		},
		version: '2026.{version}',
		urls: ['https://downloads.valentin.de/pvsol/setup_pvsolpremium_2026_{version}.exe'],
		releaseNotes: {
			releaseNotesUrl: 'https://valentin-software.com/en/products/pvsol-premium/#release-notes',
		},
	}),
};
