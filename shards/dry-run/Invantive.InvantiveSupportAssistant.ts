export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.invantive.eu/current/Invantive%20Support%20Assistant.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
