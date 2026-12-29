export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hex2f',
		repo: 'gash',
	},
	urls: [
		'https://github.com/hex2f/gash/releases/download/v{version}/gash-{version}-x64.zip',
		'https://github.com/hex2f/gash/releases/download/v{version}/gash-{version}-arm64.zip',
	],
});
