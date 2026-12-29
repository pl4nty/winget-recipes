export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cs18.movavi.com/dl/MovaviPPTToVideoConverterSetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://img.movavi.com/changelog/powerpoint-to-video-converter/changelog',
	},
});
