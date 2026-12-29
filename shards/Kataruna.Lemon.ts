export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kataruna',
		repo: 'Lemon',
		method: 'api-sort',
		tagRegex: /^windows-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/Kataruna/Lemon/releases/download/{github.rawTag}/Lemon-{version}-Setup.exe',
	],
});
