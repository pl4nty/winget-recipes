export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://avendo-app.com/en/download/',
		regex:
			/https:\/\/github\.com\/dima5163\/avendo-downloads\/releases\/download\/avendo-(?<version>\d+(?:\.\d+)+)-direct\/Avendo-\k<version>-windows-x64-(?<build>[0-9a-f]+)\.msi/i,
	},
	urls: [
		{
			url: 'https://github.com/dima5163/avendo-downloads/releases/download/avendo-{version}-direct/Avendo-{version}-windows-x64-{captures.build}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/dima5163/avendo-downloads/releases/download/avendo-{version}-direct/Avendo-{version}-windows-arm64-{captures.build}.msi',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
