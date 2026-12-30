export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://pocketcasts.com/get/windows'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
