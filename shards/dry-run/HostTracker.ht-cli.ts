export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'HostTracker',
		repo: 'cli',
	},
	urls: [
		'https://github.com/HostTracker/cli/releases/download/v{version}/ht-cli_{version}_windows_arm64.zip',
		'https://github.com/HostTracker/cli/releases/download/v{version}/ht-cli_{version}_windows_amd64.zip',
	],
});
