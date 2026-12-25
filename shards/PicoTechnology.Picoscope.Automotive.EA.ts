export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.picoauto.com/downloads',
		regex:
			/https:\/\/www\.picoauto\.com\/download\/software\/beta\/PicoScope_7_Automotive_Early_Access_(?<version>[\d.]+)\.x64\.exe/i,
	},
	urls: [
		'https://www.picoauto.com/download/software/beta/PicoScope_7_Automotive_Early_Access_{version}.x64.exe',
		'https://www.picoauto.com/download/software/beta/PicoScope_7_Automotive_Early_Access_{version}.arm64.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.picoauto.com/downloads',
	},
});
