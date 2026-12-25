export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.seventhstring.com/xscribe/download_windows.html',
		regex: /downwo\/xscsetup-(\d+\.\d+\.\d+)\.exe/i,
	},
	urls: ['https://www.seventhstring.com/xscribe/downwo/xscsetup-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.seventhstring.com/xscribe/history.html',
	},
});
