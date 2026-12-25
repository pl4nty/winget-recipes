export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cleobury',
		repo: 'AudioWindowTracker',
	},
	urls: [
		'https://github.com/Cleobury/AudioWindowTracker/releases/download/{github.rawTag}/AudioWindowTracker.exe',
	],
});
