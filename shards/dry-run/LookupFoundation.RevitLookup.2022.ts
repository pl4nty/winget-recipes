export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^RevitLookup-(2022(?:\.\d+)+)-SingleUser\.msi$/im,
		).groups[0],
	github: {
		owner: 'lookup-foundation',
		repo: 'RevitLookup',
		method: 'api-latest',
		assetRegex:
			/^(?:RevitLookup-2022[\d.]+-MultiUser\.msi|RevitLookup-2022[\d.]+-SingleUser\.msi)$/i,
	},
});
