export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rudi-q',
		repo: 'glucose_media_player',
	},
	urls: [
		'https://github.com/rudi-q/glucose_media_player/releases/download/{github.rawTag}/Glucose_{version}_x64-setup.exe',
	],
});
