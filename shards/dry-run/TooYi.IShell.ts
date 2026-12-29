export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://api.ishell.cc/versions/0',
		path: 'data.vers',
	},
	urls: ['https://api.ishell.cc/download/0/cn'],
});
