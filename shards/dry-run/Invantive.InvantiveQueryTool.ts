export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.invantive.eu/current/Invantive%20Query%20Tool.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
