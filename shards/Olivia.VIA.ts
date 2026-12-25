export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'the-via',
		repo: 'releases',
		method: 'api-latest',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/the-via/releases/releases/download/{github.rawTag}/via-{version}-win.msi',
	],
});
