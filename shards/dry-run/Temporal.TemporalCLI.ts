export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'temporalio',
		repo: 'cli',
	},
	urls: [
		'https://github.com/temporalio/cli/releases/download/v{version}/temporal_cli_{version}_windows_amd64.zip',
		'https://github.com/temporalio/cli/releases/download/v{version}/temporal_cli_{version}_windows_arm64.zip',
	],
});
