export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GhayyurAbbas',
		repo: 'KeepAlive',
	},
	urls: [
		'https://github.com/GhayyurAbbas/KeepAlive/releases/download/v{version}/KeepAlive-{version}-win-x64.zip',
		'https://github.com/GhayyurAbbas/KeepAlive/releases/download/v{version}/KeepAlive-{version}-win-arm64.zip',
	],
});
