export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://gyazo.com/api/gy_win.json',
		path: 'version',
	},
	urls: ['file'],
});
