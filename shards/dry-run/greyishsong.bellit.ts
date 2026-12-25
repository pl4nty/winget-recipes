export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'greyishsong',
		repo: 'bellit',
	},
	urls: [
		'https://github.com/greyishsong/bellit/releases/download/v{version}/bellit-windows-x64.zip',
	],
});
