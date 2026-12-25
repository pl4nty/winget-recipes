export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oras-project',
		repo: 'oras',
	},
	urls: [
		'https://github.com/oras-project/oras/releases/download/v{version}/oras_{version}_windows_amd64.zip',
		'https://github.com/oras-project/oras/releases/download/v{version}/oras_{version}_windows_arm64.zip',
	],
});
