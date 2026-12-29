export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^cc-switch-remote_(\d+(?:\.\d+)+)_x64-setup\.exe$/im,
		).groups[0],
	github: {
		owner: 'zz920',
		repo: 'cc-switch-remote',
		method: 'api-latest',
		assetRegex: /^cc-switch-remote_[\d.]+_x64-setup\.exe$/i,
	},
});
