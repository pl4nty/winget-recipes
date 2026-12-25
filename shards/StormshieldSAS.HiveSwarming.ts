export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stormshield',
		repo: 'HiveSwarming',
	},
	version: '{version}.0.0',
	urls: [
		'https://github.com/stormshield/HiveSwarming/releases/download/{github.rawTag}/HiveSwarming.exe',
	],
});
