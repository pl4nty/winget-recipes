export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tianzhentech',
		repo: 'NeatChat',
		method: 'api-sort',
		assetRegex: /_x64(-setup\.exe|_en-US\.msi)$/i,
	},
});
