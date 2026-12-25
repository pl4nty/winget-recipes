export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rexenv',
		repo: 'rexenv',
	},
	urls: [
		'https://github.com/rexenv/rexenv/releases/download/v{version}/rexenv_{version}_x64-setup.exe',
	],
});
