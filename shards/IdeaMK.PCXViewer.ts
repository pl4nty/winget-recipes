export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pcxviewer.com/',
		regex: /FREE PCX Viewer (\d+(?:\.\d+)+)</i,
	},
	version: '{version}.0.0',
	urls: [
		{
			url: 'https://pcxviewer.com/pcxviewersetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
