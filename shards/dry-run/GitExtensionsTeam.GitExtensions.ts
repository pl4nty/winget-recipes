export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^GitExtensions-x64-(\d+(?:\.\d+)+)-[\da-f]+\.msi$/im,
		).groups[0],
	github: {
		owner: 'gitextensions',
		repo: 'gitextensions',
		method: 'api-latest',
		assetRegex:
			/^(?:GitExtensions-arm64-[\d.]+-[\da-f]+\.msi|GitExtensions-x64-[\d.]+-[\da-f]+\.msi)$/i,
	},
});
