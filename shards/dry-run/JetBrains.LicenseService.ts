export default defineShard({
	strategy: 'json',
	version: {
		source: 'display',
	},
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=FLS&latest=true&type=release',
		path: 'FLS.0.downloads.windows.link',
	},
	urls: ['FLS.0.downloads.windows.link'],
});
