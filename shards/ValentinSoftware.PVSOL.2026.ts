export default defineShard({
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
});
