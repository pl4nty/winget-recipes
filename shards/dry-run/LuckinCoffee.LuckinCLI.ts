export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://open.lkcoffee.com/cli/manifest.json',
		path: 'latest',
	},
	urls: ['files.4.url', 'files.5.url'],
});
