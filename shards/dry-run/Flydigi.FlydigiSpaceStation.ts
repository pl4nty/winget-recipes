export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.flydigi.com/pc/Update/software',
		path: 'data.version',
	},
	urls: ['data.url'],
});
