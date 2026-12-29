export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PlanetLinux98',
		repo: 'weatherspell',
	},
	urls: [
		'https://github.com/PlanetLinux98/weatherspell/releases/download/v{version}/Weatherspell.exe',
	],
});
