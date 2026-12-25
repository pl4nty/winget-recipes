export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blackwell-systems',
		repo: 'shelfctl',
	},
	urls: [
		'https://github.com/blackwell-systems/shelfctl/releases/download/v{version}/shelfctl_{version}_Windows_x86_64.zip',
		'https://github.com/blackwell-systems/shelfctl/releases/download/v{version}/shelfctl_{version}_Windows_arm64.zip',
	],
});
