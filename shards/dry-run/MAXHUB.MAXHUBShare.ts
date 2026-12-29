export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ota.ifpserver.com/resources/maxhub-share?agent=d'],
});
