export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://valentin-software.com/en/products/geotsol/',
		regex: /GeoT\*SOL 2026 Release (\d+)</i,
	},
	version: '2026.{version}',
	urls: [
		{
			url: 'https://downloads.valentin.de/geotsol/setup_geotsol_2026_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://valentin-software.com/en/products/geotsol/#release-notes',
	},
});
