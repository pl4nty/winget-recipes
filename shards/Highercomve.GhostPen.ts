export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'highercomve',
		repo: 'GhostPen',
	},
	urls: [
		'https://github.com/highercomve/GhostPen/releases/download/{github.rawTag}/ghostpen-{version}-setup.exe',
	],
});
