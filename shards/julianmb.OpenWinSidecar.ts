export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'julianmb',
		repo: 'OpenWinSidecar',
	},
	urls: [
		'https://github.com/julianmb/OpenWinSidecar/releases/download/{github.rawTag}/OpenWinSidecar-Setup-{version}.exe',
	],
});
