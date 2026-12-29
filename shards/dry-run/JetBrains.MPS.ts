export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=MPS&latest=true&type=release',
		path: 'MPS.0.version',
	},
	urls: ['MPS.0.downloads.windows.link'],
});
