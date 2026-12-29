export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^Sandboxie-Classic-x64-v(\d+(?:\.\d+)+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'sandboxie-plus',
		repo: 'Sandboxie',
		method: 'api-latest',
		assetRegex: /^Sandboxie-Classic-x64-v[\d.]+\.exe$/i,
	},
});
