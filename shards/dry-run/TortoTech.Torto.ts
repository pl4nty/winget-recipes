export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TortoTech',
		repo: 'torto',
	},
	urls: [
		'https://github.com/TortoTech/torto/releases/download/v{version}/Torto-{version}-x86_64.msi',
	],
});
