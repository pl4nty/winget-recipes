export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gagarin-cloud',
		repo: 'gg',
	},
	urls: [
		'https://github.com/gagarin-cloud/gg/releases/download/v{version}/gg_{version}_windows_arm64.zip',
		'https://github.com/gagarin-cloud/gg/releases/download/v{version}/gg_{version}_windows_amd64.zip',
	],
});
