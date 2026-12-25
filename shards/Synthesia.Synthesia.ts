export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://synthesiagame.com/get?platform=win'],
		regex: /\/Synthesia-(\d+(?:\.\d+)+)-installer\.exe$/i,
	},
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://synthesiagame.com/releases',
	},
});
