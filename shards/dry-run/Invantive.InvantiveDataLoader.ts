export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.invantive.eu/current/Invantive%20Data%20Loader.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
