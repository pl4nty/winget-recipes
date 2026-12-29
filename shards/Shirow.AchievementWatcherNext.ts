export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shirowwww',
		repo: 'Achievement-Watcher-Next',
		method: 'api-latest',
		assetRegex: /^Achievement\.Watcher\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
