export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.installpackbuilder.com/pbinst.exe'],
});
