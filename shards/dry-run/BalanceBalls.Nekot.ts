export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BalanceBalls',
		repo: 'nekot',
	},
	urls: [
		'https://github.com/BalanceBalls/nekot/releases/download/v{version}/nekot_{version}_windows_386.zip',
		'https://github.com/BalanceBalls/nekot/releases/download/v{version}/nekot_{version}_windows_amd64.zip',
		'https://github.com/BalanceBalls/nekot/releases/download/v{version}/nekot_{version}_windows_arm64.zip',
	],
});
