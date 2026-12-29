export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'paveldelpozo',
		repo: 'repoke',
	},
	urls: [
		'https://github.com/paveldelpozo/repoke/releases/download/v{version}/repoke-x86_64-pc-windows-gnu.zip',
	],
});
