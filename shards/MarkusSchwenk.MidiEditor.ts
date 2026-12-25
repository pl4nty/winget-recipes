export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'markusschwenk',
		repo: 'midieditor',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^MidiEditor-\d+(?:\.\d+)+-Setup\.exe$/i,
	},
});
