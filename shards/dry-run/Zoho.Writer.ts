export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://files-accl.zohopublic.com/public/zohowriter/download/windows'],
});
