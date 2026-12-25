export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tinyrack-net',
		repo: 'dotweave',
	},
	urls: [
		'https://github.com/tinyrack-net/dotweave/releases/download/v{version}/dotweave-win-x64.exe',
		'https://github.com/tinyrack-net/dotweave/releases/download/v{version}/dotweave-win-arm64.exe',
	],
});
