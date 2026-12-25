export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.ptomaster.com/version.json',
		path: 'version',
	},
	urls: ['downloadUrl'],
});
