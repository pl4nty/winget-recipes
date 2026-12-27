export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maranda-dev',
		repo: 'BuffMyBar-W26',
	},
	urls: [
		'https://github.com/maranda-dev/BuffMyBar-W26/releases/download/v{version}/Buffmybar-W26.exe',
	],
});
