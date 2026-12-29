export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^mRemoteNG-Installer-(\d+(?:\.\d+)+)\.msi$/im,
		).groups[0],
	github: {
		owner: 'mRemoteNG',
		repo: 'mRemoteNG',
		method: 'api-latest',
		assetRegex: /^mRemoteNG-Installer-[\d.]+\.msi$/i,
	},
});
