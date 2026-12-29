export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^sefirah-(\d+(?:\.\d+)+)\.\d+-win-x86-x64-arm64\.Msixbundle$/im,
		).groups[0],
	github: {
		owner: 'shrimqy',
		repo: 'Sefirah',
		method: 'api-latest',
		assetRegex: /^sefirah-[\d.]+-win-x86-x64-arm64\.Msixbundle$/i,
	},
});
