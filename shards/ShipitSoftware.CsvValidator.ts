export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shipit-software',
		repo: 'csv-validator',
		method: 'api-sort',
		tagRegex: /^windows-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/shipit-software/csv-validator/releases/download/{github.rawTag}/shipit-csv-validator-windows-x64.zip',
	],
});
