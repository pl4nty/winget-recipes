export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wharflab',
		repo: 'tally',
	},
	urls: [
		'https://github.com/wharflab/tally/releases/download/v{version}/tally_{version}_Windows_x86_64.exe',
		'https://github.com/wharflab/tally/releases/download/v{version}/tally_{version}_Windows_arm64.exe',
	],
});
