export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'go-sqlcmd',
	},
	urls: [
		'https://github.com/microsoft/go-sqlcmd/releases/download/v{version}/sqlcmd-amd64.msi',
		'https://github.com/microsoft/go-sqlcmd/releases/download/v{version}/sqlcmd-windows-amd64.zip',
		'https://github.com/microsoft/go-sqlcmd/releases/download/v{version}/sqlcmd-arm64.msi',
		'https://github.com/microsoft/go-sqlcmd/releases/download/v{version}/sqlcmd-windows-arm64.zip',
	],
});
