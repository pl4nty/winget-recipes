export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Apache-NetBeans-(\d+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'codelerity',
		repo: 'netbeans-packages',
		method: 'api-latest',
		assetRegex: /^Apache-NetBeans-\d+\.exe$/i,
	},
});
