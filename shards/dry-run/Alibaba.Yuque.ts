export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://app.nlark.com/yuque-desktop/v5/public/windows-stable.json',
		path: 'version',
	},
	urls: ['files.1.url'],
});
