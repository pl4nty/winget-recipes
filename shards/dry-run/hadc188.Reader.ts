export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hadc188',
		repo: 'reader',
	},
	urls: [
		'https://github.com/hadc188/reader/releases/download/v{version}/Reader-v{version}-windows-x64-setup.exe',
	],
});
