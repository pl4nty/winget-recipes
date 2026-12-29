export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://dsadata.intel.com/installer'],
});
