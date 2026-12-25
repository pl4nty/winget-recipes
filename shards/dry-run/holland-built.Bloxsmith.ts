export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'holland-built',
		repo: 'bloxsmith',
	},
	urls: [
		'https://github.com/holland-built/bloxsmith/releases/download/v{version}/bloxsmith_{version}_windows_amd64.zip',
	],
});
