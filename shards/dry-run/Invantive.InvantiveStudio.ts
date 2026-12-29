export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.invantive.eu/current/Invantive%20Studio.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
