export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lxndr',
		repo: 'gswatcher',
	},
	urls: [
		'https://github.com/lxndr/gswatcher/releases/download/{github.rawTag}/gswatcher-{version}-windows-portable-aarch64.zip',
		'https://github.com/lxndr/gswatcher/releases/download/{github.rawTag}/gswatcher-{version}-windows-portable-x86_64.zip',
	],
});
