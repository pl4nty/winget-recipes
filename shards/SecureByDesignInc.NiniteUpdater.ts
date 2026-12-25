export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://ninite.com/updater/e8909e38a7463f3d4e7ae128f7068c47a4ce40ec/NiniteUpdater.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://ninite.com/updater/e8909e38a7463f3d4e7ae128f7068c47a4ce40ec/NiniteUpdater.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://ninite.com/updater/download',
		header: 'etag',
	},
});
