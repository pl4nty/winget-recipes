export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LorenEteval',
		repo: 'Furious',
		method: 'api-latest',
		assetRegex: /^Furious-[\w.-]+-amd64\.zip$/,
	},
});
