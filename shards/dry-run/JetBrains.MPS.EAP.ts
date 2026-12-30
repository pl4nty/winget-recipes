export default defineShard({
	strategy: 'json',
	version: 'MPS-{version}',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=MPS&latest=true&type=eap',
		path: 'MPS.0.build',
	},
	urls: ['MPS.0.downloads.windows.link'],
});
