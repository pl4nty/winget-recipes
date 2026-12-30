export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=WRS&type=eap&latest=true',
		path: 'WRS.0.build',
	},
	urls: ['WRS.0.downloads.windows.link'],
});
