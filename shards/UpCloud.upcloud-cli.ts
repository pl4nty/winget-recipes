export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'UpCloudLtd',
		repo: 'upcloud-cli',
	},
	urls: [
		'https://github.com/UpCloudLtd/upcloud-cli/releases/download/v{version}/upcloud-cli_{version}_windows_x86_64.zip',
		'https://github.com/UpCloudLtd/upcloud-cli/releases/download/v{version}/upcloud-cli_{version}_windows_arm64.zip',
	],
});
