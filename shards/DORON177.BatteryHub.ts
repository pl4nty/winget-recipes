export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'battery-hub',
		repo: 'battery-hub',
	},
	urls: [
		'https://github.com/battery-hub/battery-hub/releases/download/{github.rawTag}/Battery-Hub-Update-{version}.exe',
	],
});
