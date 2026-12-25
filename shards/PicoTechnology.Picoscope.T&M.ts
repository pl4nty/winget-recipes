export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.picotech.com/downloads/_lightbox/picoscope-7-stable-for-windows',
		regex: /\/download\/software\/sr\/PicoScope_7_TandM_(?<version>\d+(?:\.\d+)+)\.x64\.exe/i,
	},
	urls: [
		'https://www.picotech.com/download/software/sr/PicoScope_7_TandM_{version}.x64.exe',
		'https://www.picotech.com/download/software/sr/PicoScope_7_TandM_{version}.arm64.exe',
	],
});
