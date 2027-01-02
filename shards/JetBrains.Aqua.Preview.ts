export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=QA&type=eap&latest=true',
		path: 'QA.0.build',
	},
	urls: ['QA.0.downloads.windows.link'],
});
