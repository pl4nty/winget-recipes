export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MaLuns',
		repo: 'wallhaven-electron',
		method: 'api-latest',
		assetRegex: /^one-wallhaven\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
