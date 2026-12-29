export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AnEvilBurrito',
		repo: 'win_power_monitor',
	},
	urls: [
		'https://github.com/AnEvilBurrito/win_power_monitor/releases/download/v{version}/wpm-v{version}-windows-x64.zip',
	],
});
