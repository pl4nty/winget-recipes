export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'pi-day',
		method: 'api-sort',
		tagRegex: /^windows-snapshot-/,
		perPage: 100,
	},
	urls: [
		'https://github.com/huvubb/pi-day/releases/download/{github.rawTag}/pi-day.exe',
	],
});
