export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gary23w',
		repo: 'Hodometer',
	},
	urls: [
		'https://github.com/gary23w/Hodometer/releases/download/v{version}/Hodometer.exe',
	],
});
