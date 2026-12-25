export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XxHuberrr',
		repo: 'Mineradio-paused',
	},
	urls: [
		'https://github.com/XxHuberrr/Mineradio-paused/releases/download/v{version}/Mineradio-{version}-Setup.exe',
	],
});
