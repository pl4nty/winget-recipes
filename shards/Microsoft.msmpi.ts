export default defineShard({
	strategy: 'ms-download-center',
	msDownloadCenter: {
		id: 105289,
		regex: /^(?:msmpisetup\.exe)$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/microsoft/Microsoft-MPI/releases',
	},
});
