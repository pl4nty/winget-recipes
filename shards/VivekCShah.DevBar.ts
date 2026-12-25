export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vivek-C-Shah',
		repo: 'DevBar',
	},
	urls: [
		'https://github.com/Vivek-C-Shah/DevBar/releases/download/v{version}/DevBar-Setup-{version}.exe',
	],
});
