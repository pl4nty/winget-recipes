export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mongodb-js',
		repo: 'compass',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/mongodb-js/compass/releases/download/{github.rawTag}/mongodb-compass-isolated-{version}-win32-x64.msi',
	],
});
