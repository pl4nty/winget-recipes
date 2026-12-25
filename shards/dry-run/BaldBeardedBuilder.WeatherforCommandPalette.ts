export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'baldbeardedbuilder',
		repo: 'WeatherExtension',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/baldbeardedbuilder/WeatherExtension/releases/download/{github.rawTag}/WeatherExtension_{version}.0_x64.msix',
		'https://github.com/baldbeardedbuilder/WeatherExtension/releases/download/{github.rawTag}/WeatherExtension_{version}.0_arm64.msix',
	],
});
