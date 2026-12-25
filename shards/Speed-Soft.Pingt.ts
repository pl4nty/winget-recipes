export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.speed-soft.de/software/pingt/?language=en',
		regex: /"softwareVersion":"(?<version>\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://www.speed-soft.de/files/pingt/{version}/pingt.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.speed-soft.de/software/pingt/releasenotes.php?language=en',
	},
});
