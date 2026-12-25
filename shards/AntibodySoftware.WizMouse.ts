export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://antibody-software.com/web/software/software/wizmouse-makes-your-mouse-wheel-work-on-the-window-under-the-mouse/',
		regex: /\/files\/wizmouse_(\d+(?:_\d+)+)_setup\.exe/i,
	},
	version: '{version|_|.}',
	urls: ['https://antibody-software.com/files/wizmouse_{version|.|_}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl:
			'https://antibody-software.com/web/software/software/wizmouse-makes-your-mouse-wheel-work-on-the-window-under-the-mouse/',
	},
});
