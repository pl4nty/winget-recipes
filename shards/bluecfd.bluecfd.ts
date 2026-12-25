export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blueCFD',
		repo: 'Core',
		tagRegex: /^blueCFD-Core-/,
	},
	version: '{version|-|.}.0.0',
	urls: [
		'https://github.com/blueCFD/Core/releases/download/{github.rawTag}/{github.rawTag}-win64-setup.exe',
	],
});
