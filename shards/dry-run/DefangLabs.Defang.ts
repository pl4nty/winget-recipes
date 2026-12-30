export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DefangLabs',
		repo: 'defang',
	},
	urls: [
		'https://github.com/DefangLabs/defang/releases/download/{github.rawTag}/defang_{version}_windows_arm64.zip',
		'https://github.com/DefangLabs/defang/releases/download/{github.rawTag}/defang_{version}_windows_amd64.zip',
	],
});
