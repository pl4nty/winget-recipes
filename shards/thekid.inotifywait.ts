export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'inotifywait-for-Windows',
	},
	urls: [
		'https://github.com/PolarGoose/inotifywait-for-Windows/releases/download/{github.rawTag}/inotifywait.zip',
	],
});
