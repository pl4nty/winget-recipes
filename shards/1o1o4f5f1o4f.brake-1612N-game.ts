export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1o1o4f5f1o4f',
		repo: 'brake-1612n-game',
	},
	urls: [
		'https://github.com/1o1o4f5f1o4f/brake-1612n-game/releases/download/v{version}/brake.exe',
	],
});
