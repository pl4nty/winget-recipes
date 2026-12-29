export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tejas20',
		repo: 'TokenFuel',
	},
	urls: [
		'https://github.com/tejas20/TokenFuel/releases/download/v{version}/TokenFuel.exe',
	],
});
