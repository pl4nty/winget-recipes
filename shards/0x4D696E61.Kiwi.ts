export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itwasforyou',
		repo: 'Kiwi',
	},
	urls: [
		'https://github.com/itwasforyou/Kiwi/releases/download/v{version}/Kiwi-Setup-{version}.exe',
	],
});
