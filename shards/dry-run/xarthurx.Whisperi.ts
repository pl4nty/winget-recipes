export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xarthurx',
		repo: 'whisperi',
	},
	urls: [
		'https://github.com/xarthurx/whisperi/releases/download/v{version}/Whisperi_{version}_x64-setup.exe',
	],
});
