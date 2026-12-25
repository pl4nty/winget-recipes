export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'justequal',
		repo: 'VibeCalendar',
	},
	urls: [
		'https://github.com/justequal/VibeCalendar/releases/download/v{version}/VibeCalendar-Setup-{version}.exe',
	],
});
