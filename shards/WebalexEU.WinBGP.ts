export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webalexeu',
		repo: 'WinBGP',
	},
	urls: [
		'https://github.com/webalexeu/WinBGP/releases/download/{github.rawTag}/WinBGP-{version}-amd64.msi',
	],
});
