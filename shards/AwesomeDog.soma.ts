export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AwesomeDog',
		repo: 'soma',
	},
	urls: [
		'https://github.com/AwesomeDog/soma/releases/download/{github.rawTag}/soma-windows-x64.exe',
	],
});
