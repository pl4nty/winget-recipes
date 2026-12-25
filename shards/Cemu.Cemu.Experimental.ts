export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cemu-project',
		repo: 'Cemu',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/cemu-project/Cemu/releases/download/{github.rawTag}/cemu-{version}-windows-x64.zip',
	],
});
