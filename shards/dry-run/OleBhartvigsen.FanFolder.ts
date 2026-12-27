export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'olebhartvigsen',
		repo: 'FanFolder',
	},
	urls: [
		'https://github.com/olebhartvigsen/FanFolder/releases/download/v{version}/FanFolderSetup-x64.msi',
		'https://github.com/olebhartvigsen/FanFolder/releases/download/v{version}/FanFolderSetup-arm64.msi',
	],
});
