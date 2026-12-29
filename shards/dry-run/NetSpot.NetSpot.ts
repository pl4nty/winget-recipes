export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.netspotapp.com/download/Win/NetSpot.exe'],
	replace: true,
});
