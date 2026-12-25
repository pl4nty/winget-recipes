export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amanogawa01',
		repo: 'time-traveler',
	},
	urls: [
		'https://github.com/amanogawa01/time-traveler/releases/download/{github.rawTag}/time-traveler.exe',
	],
});
