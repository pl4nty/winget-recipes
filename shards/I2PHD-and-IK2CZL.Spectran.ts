export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.sdradio.eu/weaksignals/spectran.html',
		regex: /code\/specpakv(?<raw>(?<major>\d+)_(?<minor>\d+))\.exe/i,
	},
	version: '{captures.major}.{captures.minor}',
	urls: ['https://www.sdradio.eu/weaksignals/code/specpakv{captures.raw}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.sdradio.eu/weaksignals/spectran.html',
	},
});
