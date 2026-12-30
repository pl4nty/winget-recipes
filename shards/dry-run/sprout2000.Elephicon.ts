export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sprout2000',
		repo: 'elephicon',
		method: 'api-latest',
		assetRegex: /^Elephicon-[\w.-]+-x64-installer\.exe$/,
	},
});
