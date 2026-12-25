export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JustGenius-s',
		repo: 'DSH-Desktop',
	},
	urls: [
		'https://github.com/JustGenius-s/DSH-Desktop/releases/download/v{version}/DSH-Desktop.Setup.{version}.exe',
	],
});
