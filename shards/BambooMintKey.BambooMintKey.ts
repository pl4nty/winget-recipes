export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thatislg',
		repo: 'BambooMintKey',
		method: 'api-list',
		tagRegex: /^windows-v/,
		assetRegex: /^BambooMintKey-Setup\.exe$/i,
	},
});
