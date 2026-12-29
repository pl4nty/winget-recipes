export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mongodb-js',
		repo: 'compass',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/mongodb-js/compass/releases/download/v{version}/mongodb-compass-{version}-win32-x64.msi',
	],
});
