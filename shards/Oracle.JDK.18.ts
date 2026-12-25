export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.oracle.com/java/technologies/javase/jdk18-archive-downloads.html',
		regex: /\/java\/18\/archive\/jdk-(18\.\d+(?:\.\d+)+)_windows-x64_bin\.msi/i,
	},
	urls: ['https://download.oracle.com/java/18/archive/jdk-{version}_windows-x64_bin.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.oracle.com/java/technologies/javase/{version|.|-}-relnotes.html',
	},
});
