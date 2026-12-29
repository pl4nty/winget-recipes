export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'klinker24',
		repo: 'google-calendar-desktop',
	},
	urls: [
		'https://github.com/klinker24/google-calendar-desktop/releases/download/{github.rawTag}/calendar-{version}.exe',
	],
});
