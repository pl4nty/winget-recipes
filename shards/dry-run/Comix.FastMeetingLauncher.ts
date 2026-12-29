export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://fs.hst.com/download/FMLauncher.exe'],
});
