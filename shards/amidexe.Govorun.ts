export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amidexe',
		repo: 'govorun-lite',
		method: 'api-sort',
		tagRegex: /^desktop-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/amidexe/govorun-lite/releases/download/{github.rawTag}/Govorun-Windows-{version}.exe',
	],
});
