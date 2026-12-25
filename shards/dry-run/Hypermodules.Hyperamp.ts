export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hypermodules',
		repo: 'hyperamp',
	},
	urls: [
		'https://github.com/hypermodules/hyperamp/releases/download/v{version}/Hyperamp-Setup-{version}.exe',
	],
});
