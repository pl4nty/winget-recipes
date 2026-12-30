export default defineShard({
	strategy: 'github-release',
	version: ({ github }) =>
		Anthelion.match(
			github.assets.map(({ name }) => name).join('\n'),
			/^OpenSSH-Win32-v(\d+(?:\.\d+)+)\.msi$/im,
		).groups[0],
	github: {
		owner: 'PowerShell',
		repo: 'Win32-OpenSSH',
		method: 'api-list',
		kind: 'all',
		tagRegex: /-Preview$/,
		perPage: 100,
		assetRegex:
			/^(?:OpenSSH-ARM64-v[\d.]+\.msi|OpenSSH-Win32-v[\d.]+\.msi|OpenSSH-Win64-v[\d.]+\.msi)$/i,
	},
});
