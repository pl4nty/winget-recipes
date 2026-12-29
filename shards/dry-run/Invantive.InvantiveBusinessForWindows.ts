export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.invantive.eu/current/Invantive%20Business%20for%20Windows.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
