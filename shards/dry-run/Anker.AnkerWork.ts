export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://ankerwork.s3.us-west-2.amazonaws.com/electron/AnkerWork-Setup-ia32.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://us.ankerwork.com/pages/download-software',
	},
});
