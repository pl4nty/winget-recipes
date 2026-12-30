export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dl.rasterex.com/RxView_RxHighlightR21B470_64bit.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
