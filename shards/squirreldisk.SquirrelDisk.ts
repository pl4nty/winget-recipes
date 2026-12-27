export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'adileo',
		repo: 'squirreldisk',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/adileo/squirreldisk/releases/download/{github.rawTag}/SquirrelDisk-Windows.msi',
	],
});
