export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'exoscale',
		repo: 'cli',
	},
	urls: [
		'https://github.com/exoscale/cli/releases/download/{github.rawTag}/exoscale-cli_{version}_windows_amd64.zip',
		'https://github.com/exoscale/cli/releases/download/{github.rawTag}/exoscale-cli_{version}_windows_arm64.zip',
	],
});
