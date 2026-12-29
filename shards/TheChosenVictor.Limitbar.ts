export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vsolano9',
		repo: 'limitbar',
	},
	urls: [
		'https://github.com/vsolano9/limitbar/releases/download/v{version}/limitbar.exe',
	],
});
