export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://app.swup.update.sony.net/xperia-companion/update-application/windows/manifest.json',
		path: 'updateApplication.version',
	},
	urls: [
		{
			url: 'https://app.swup.update.sony.net/xperia-companion/installers/latest/Xperia_Companion.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
