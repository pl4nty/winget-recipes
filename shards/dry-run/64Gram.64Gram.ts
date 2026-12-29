export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TDesktop-x64',
		repo: 'tdesktop',
		method: 'api-latest',
		assetRegex: /^64Gram-x\d+(?:[._]\d+)*\.exe$/i,
	},
});
