export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^wsurge-(\d+(?:\.\d+)+\+\d+)-windows-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'wsurge404',
		repo: 'wsurge',
		method: 'api-latest',
		assetRegex: /^wsurge-[\d.]+\+\d+-windows-setup\.exe$/i,
	},
});
