export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://d1tik0o5ahgjm.cloudfront.net/peugeot/peugeot_update.exe'],
});
