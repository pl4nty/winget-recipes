export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RSU&latest=true&type=eap',
		path: 'RSU.0.version',
	},
	version: '{version|.EAP| EAP }',
	urls: [
		{
			url: 'RSU.0.downloads.windowsWeb.link',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.jetbrains.com/resharper/nextversion/',
	},
});
