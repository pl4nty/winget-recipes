export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'caarlos0',
		repo: 'timer',
	},
	urls: [
		'https://github.com/caarlos0/timer/releases/download/v{version}/timer_windows_amd64.zip',
		'https://github.com/caarlos0/timer/releases/download/v{version}/timer_windows_arm64.zip',
	],
});
