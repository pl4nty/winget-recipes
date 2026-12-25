export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daonware-it',
		repo: 'OpenClean',
	},
	urls: [
		'https://github.com/daonware-it/OpenClean/releases/download/{github.rawTag}/OpenClean-Setup-{version}.exe',
	],
});
