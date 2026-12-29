export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nightsult',
		repo: 'mezi-app',
	},
	urls: [
		'https://github.com/nightsult/mezi-app/releases/download/v{version}/Mezi-Setup.exe',
	],
});
