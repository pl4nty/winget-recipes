export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OSTooling',
		repo: 'UUPMediaCreator',
	},
	urls: [
		'https://github.com/OSTooling/UUPMediaCreator/releases/download/{github.rawTag}/win-arm64-binaries.zip',
		'https://github.com/OSTooling/UUPMediaCreator/releases/download/{github.rawTag}/win-x64-binaries.zip',
		'https://github.com/OSTooling/UUPMediaCreator/releases/download/{github.rawTag}/win-x86-binaries.zip',
	],
});
