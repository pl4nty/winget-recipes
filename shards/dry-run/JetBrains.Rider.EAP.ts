export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RD&latest=true&type=eap',
		path: 'RD.0.build',
	},
	urls: ['RD.0.downloads.windows.link', 'RD.0.downloads.windowsARM64.link'],
});
