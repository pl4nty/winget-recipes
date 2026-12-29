export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WaveSpeedAI',
		repo: 'wavespeed-cli',
	},
	urls: [
		'https://github.com/WaveSpeedAI/wavespeed-cli/releases/download/v{version}/wavespeed-windows-x64.exe',
	],
});
