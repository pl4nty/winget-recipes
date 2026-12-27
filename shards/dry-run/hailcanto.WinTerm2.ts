export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hailcanto',
		repo: 'Winterm2',
		tagRegex: /^V/,
	},
	urls: [
		'https://github.com/hailcanto/Winterm2/releases/download/{github.rawTag}/WinTerm2.Setup.{version}.exe',
	],
});
