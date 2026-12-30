export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thewh1teagle',
		repo: 'serust',
		method: 'api-latest',
		assetRegex: /^serust-x86_64-pc-windows-msvc\.zip$/,
	},
});
