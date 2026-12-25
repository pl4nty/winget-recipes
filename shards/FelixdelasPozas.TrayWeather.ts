export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'FelixdelasPozas',
		repo: 'TrayWeather',
	},
	urls: [
		'https://github.com/FelixdelasPozas/TrayWeather/releases/download/{github.rawTag}/TrayWeather_v{version}_Setup.exe',
	],
});
