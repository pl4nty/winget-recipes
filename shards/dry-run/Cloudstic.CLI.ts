export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Cloudstic',
		repo: 'cli',
	},
	urls: [
		'https://github.com/Cloudstic/cli/releases/download/v{version}/cloudstic_{version}_windows_amd64.zip',
		'https://github.com/Cloudstic/cli/releases/download/v{version}/cloudstic_{version}_windows_arm64.zip',
	],
});
