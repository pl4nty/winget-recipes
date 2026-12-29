export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.swisstopo.admin.ch/en/geodetic-software-geosuite',
		regex: /\s*<strong>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://geosuite.swisstopo.ch/GeoSuite17_{version}_swisstopo_x64.msi',
			overrides: { Architecture: 'x86' },
		},
	],
});
