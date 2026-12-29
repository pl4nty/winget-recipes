export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://downloads.belarc.com/advisor/advisorinstaller.exe'],
});
