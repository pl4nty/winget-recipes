export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ds415057r4',
		repo: 'ncp-nuke',
	},
	urls: [
		'https://github.com/ds415057r4/ncp-nuke/releases/download/v{version}/ncp-nuke-windows-amd64.msi',
	],
});
