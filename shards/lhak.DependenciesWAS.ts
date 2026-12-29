export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^DependenciesWAS-(\d+)-x64\.zip$/im,
		).groups[0],
	github: {
		owner: 'lhak',
		repo: 'Dependencies',
		method: 'api-latest',
		assetRegex: /^DependenciesWAS-\d+-x64\.zip$/i,
	},
});
