export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vulpini-br',
		repo: 'quadra',
		method: 'api-sort',
		tagRegex: /^windows-v/,
		perPage: 100,
	},
	urls: [
		'https://github.com/vulpini-br/quadra/releases/download/{github.rawTag}/Quadra-x64.exe',
		'https://github.com/vulpini-br/quadra/releases/download/{github.rawTag}/Quadra-arm64.exe',
	],
});
