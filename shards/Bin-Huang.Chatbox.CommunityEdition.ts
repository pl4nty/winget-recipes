export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chatboxai',
		repo: 'chatbox',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Chatbox\.CE-\d+(?:[._]\d+)*-Setup\.exe$/i,
		perPage: 100,
	},
});
