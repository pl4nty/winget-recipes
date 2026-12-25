export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xingranya',
		repo: 'GitHub-Stars-AI-Tools',
		method: 'api-sort',
		perPage: 100,
		assetRegex: /_x64-setup\.exe$/i,
	},
});
