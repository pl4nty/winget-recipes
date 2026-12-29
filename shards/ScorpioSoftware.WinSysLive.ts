export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zodiacon',
		repo: 'WinSysLive',
	},
	urls: [
		'https://github.com/zodiacon/WinSysLive/releases/download/v{version}/WinSysLive-{version}-x64.zip',
	],
});
