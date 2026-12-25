export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Zettlr',
		repo: 'Zettlr',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Zettlr/Zettlr/releases/download/{github.rawTag}/Zettlr-{version}-x64.exe',
	],
});
