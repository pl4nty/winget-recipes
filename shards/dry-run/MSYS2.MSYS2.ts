export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^msys\d+-x86_64-(\d+)\.exe$/im,
		).groups[0],
	github: {
		owner: 'msys2',
		repo: 'msys2-installer',
		method: 'api-latest',
		assetRegex: /^(?:msys\d+-arm64-\d+\.exe|msys\d+-x86_64-\d+\.exe)$/i,
	},
});
