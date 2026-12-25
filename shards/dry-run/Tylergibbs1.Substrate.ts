export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tylergibbs1',
		repo: 'substrate',
	},
	urls: [
		'https://github.com/tylergibbs1/substrate/releases/download/v{version}/Substrate-Setup-{version}.exe',
	],
});
