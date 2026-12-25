export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.pictoselector.eu/news/versions/',
		regex: /versions\/version-(\d+(?:\.\d+)+)\//i,
	},
	urls: ['https://picto.cloud/setup_complete.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.pictoselector.eu/news/versions/version-{version}/',
	},
});
