export default defineShard({
	strategy: 'json',
	json: {
		url: 'http://fm.dl.126.net/mailmaster/update2/update_config.json',
		path: 'full.0.ver',
	},
	urls: ['http://fm.dl.126.net/mailmaster/update2/mail-{version}.exe'],
});
