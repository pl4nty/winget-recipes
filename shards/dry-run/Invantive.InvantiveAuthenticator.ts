export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://download.invantive.eu/current/Invantive%20Authenticator.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
