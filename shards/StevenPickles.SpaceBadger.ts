export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stevenpickles',
		repo: 'spacebadger',
	},
	urls: [
		'https://github.com/stevenpickles/spacebadger/releases/download/v{version}/SpaceBadger-{version}-windows-x64.zip',
	],
});
