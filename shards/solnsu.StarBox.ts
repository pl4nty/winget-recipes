export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'solnsu',
		repo: 'StarBox_AITools',
		method: 'api-latest',
		assetRegex: /^StarBox-[\w.-]+-x64\.exe$/,
	},
});
