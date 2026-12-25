export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fredemmott',
		repo: 'Freds-Controller-Tester',
		method: 'api-latest',
		assetRegex: /^Freds-Controller-Tester-v\d+(?:\.\d+)+\.zip$/i,
	},
});
