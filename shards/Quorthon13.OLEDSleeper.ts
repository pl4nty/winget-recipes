export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Quorthon13',
		repo: 'OLED-Sleeper',
	},
	urls: [
		'https://github.com/Quorthon13/OLED-Sleeper/releases/download/v{version}/OLED-Sleeper-{version}-Setup.exe',
	],
});
