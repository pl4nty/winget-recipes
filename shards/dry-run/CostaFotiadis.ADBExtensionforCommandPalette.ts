export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CostaFot',
		repo: 'AdbExtension',
	},
	urls: [
		'https://github.com/CostaFot/AdbExtension/releases/download/{github.rawTag}/AdbExtension_{version}_arm64.msix',
		'https://github.com/CostaFot/AdbExtension/releases/download/{github.rawTag}/AdbExtension_{version}_x64.msix',
		'https://github.com/CostaFot/AdbExtension/releases/download/{github.rawTag}/AdbExtension_{version}_Bundle.msixbundle',
	],
});
