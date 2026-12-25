export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ryanSN',
		repo: 'winmoji',
	},
	urls: [
		'https://github.com/ryanSN/winmoji/releases/download/{github.rawTag}/winMoji-{github.rawTag}-setup.exe',
	],
});
