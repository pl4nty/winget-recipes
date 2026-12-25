export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'levon2805',
		repo: 'SoundBar',
	},
	urls: [
		'https://github.com/levon2805/SoundBar/releases/download/{github.rawTag}/SoundBar-v{version}-windows-x64.zip',
	],
});
