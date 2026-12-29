export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mediahuman.com/audio-converter/changelog.html',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://www.mediahuman.com/files/MHAudioConverter.exe',
		'https://www.mediahuman.com/files/MHAudioConverter-x64.exe',
	],
});
