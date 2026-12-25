export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'netpack',
		repo: 'XFB',
	},
	urls: [
		'https://github.com/netpack/XFB/releases/download/v{version}/XFB-{version}-Setup.exe',
		'https://github.com/netpack/XFB/releases/download/v{version}/XFB-{version}-arm64-Setup.exe',
	],
});
