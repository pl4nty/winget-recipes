export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.picotech.com/downloads/_lightbox/picoscope-7-early-access-for-windows',
		regex:
			/\/download\/software\/beta\/PicoScope_7_TandM_Early_Access_(?<version>\d+(?:\.\d+)+)\.x64\.exe/i,
	},
	urls: [
		'https://www.picotech.com/download/software/beta/PicoScope_7_TandM_Early_Access_{version}.x64.exe',
		'https://www.picotech.com/download/software/beta/PicoScope_7_TandM_Early_Access_{version}.arm64.exe',
	],
});
