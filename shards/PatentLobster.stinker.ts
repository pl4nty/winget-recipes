export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PatentLobster',
		repo: 'stinker',
		assetRegex: /^Stinker-Setup-[\w.+-]+\.exe$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
