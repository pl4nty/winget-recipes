export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://file-assets.hifox.com/download/HiFox-windows-x64-latest.zip'],
});
