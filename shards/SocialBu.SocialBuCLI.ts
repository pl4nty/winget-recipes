export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'socialbu',
		repo: 'socialbu-cli',
	},
	urls: [
		'https://github.com/socialbu/socialbu-cli/releases/download/v{version}/socialbu_{version}_windows_amd64.zip',
		'https://github.com/socialbu/socialbu-cli/releases/download/v{version}/socialbu_{version}_windows_arm64.zip',
	],
});
