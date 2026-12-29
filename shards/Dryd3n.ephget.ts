export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dryd33n',
		repo: 'ephget',
	},
	urls: [
		'https://github.com/Dryd33n/ephget/releases/download/v{version}/ephget-v{version}-windows-x64.zip',
	],
});
