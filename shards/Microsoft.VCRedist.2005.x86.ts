export default defineShard({
	strategy: 'ms-download-center',
	version: {
		source: 'display',
	},
	msDownloadCenter: {
		id: 26347,
		regex: /^(?:vcredist_x86\.EXE)$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://support.microsoft.com/en-us/servicing/visual-studio/update/2017/01/ms11-025-description-of-the-security-update-for-visual-c-2005-sp1-redistributable-package-june-14-20',
	},
});
