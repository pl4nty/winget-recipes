export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.heaventools.com/download/restuner_setup.exe'],
		regex: /\/ResTuner_(?<major>\d)(?<minor>\d+)_setup\.exe$/i,
	},
	version: '{captures.major}.{captures.minor}',
	releaseNotes: {
		releaseNotesUrl: 'https://www.heaventools.com/resource-tuner-news.htm',
	},
});
