export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bomly-dev',
		repo: 'bomly-cli',
	},
	urls: [
		'https://github.com/bomly-dev/bomly-cli/releases/download/v{version}/bomly_{version}_windows_arm64.zip',
		'https://github.com/bomly-dev/bomly-cli/releases/download/v{version}/bomly_{version}_windows_amd64.zip',
	],
});
