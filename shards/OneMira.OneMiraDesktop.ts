export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^OneMira-Windows-(\d+(?:\.\d+)+)-x64-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'onemira-space',
		repo: 'onemira-updates',
		method: 'api-latest',
		assetRegex: /^OneMira-Windows-[\d.]+-x64-setup\.exe$/i,
	},
});
