export default defineShard({
	strategy: 'ms-download-center',
	version: {
		source: 'display',
	},
	msDownloadCenter: {
		id: 26999,
		regex: /^(?:vcredist_x64\.exe)$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://support.microsoft.com/en-us/servicing/visual-studio/update/2017/01/ms11-025-description-of-the-security-update-for-visual-c-2010-service-pack-1-august-9-2011',
	},
});
