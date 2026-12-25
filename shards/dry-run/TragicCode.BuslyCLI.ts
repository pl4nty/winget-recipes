export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TraGicCode',
		repo: 'busly-cli',
	},
	urls: [
		'https://github.com/TraGicCode/busly-cli/releases/download/v{version}/busly-cli-v{version}-win-x64.zip',
	],
});
