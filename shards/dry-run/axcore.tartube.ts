export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axcore',
		repo: 'tartube',
	},
	urls: [
		'https://github.com/axcore/tartube/releases/download/v{version}/install-tartube-{version}-64bit.exe',
	],
});
