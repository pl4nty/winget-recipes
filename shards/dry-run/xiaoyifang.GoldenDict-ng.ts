export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xiaoyifang',
		repo: 'goldendict-ng',
		method: 'api-latest',
		assetRegex: /^GoldenDict-ng-\d+(?:[._]\d+)*-Qt\d+(?:[._]\d+)*-Windows-installer\.exe$/i,
	},
});
