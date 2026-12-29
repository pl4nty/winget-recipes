export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hassaankh10',
		repo: 'MenuOCR',
		method: 'api-sort',
		tagRegex: /^windows-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Hassaankh10/MenuOCR/releases/download/{github.rawTag}/MenuOCR-Windows-x64-{version}-Setup.exe',
	],
});
