export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'antimatter-studios',
		repo: 'ext4-win-driver',
	},
	urls: [
		'https://github.com/antimatter-studios/ext4-win-driver/releases/download/v{version}/ext4-win-driver-{version}-arm64-Setup.exe',
		'https://github.com/antimatter-studios/ext4-win-driver/releases/download/v{version}/ext4-win-driver-{version}-x64-Setup.exe',
	],
});
