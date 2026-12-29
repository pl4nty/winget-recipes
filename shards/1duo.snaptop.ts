export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '1duo',
		repo: 'snaptop',
	},
	urls: [
		'https://github.com/1duo/snaptop/releases/download/v{version}/snaptop-v{version}-arm64.zip',
	],
});
