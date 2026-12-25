export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AssetRipper',
		repo: 'AssetRipper',
	},
	urls: [
		'https://github.com/AssetRipper/AssetRipper/releases/download/{version}/AssetRipper_win_x64.zip',
		'https://github.com/AssetRipper/AssetRipper/releases/download/{version}/AssetRipper_win_arm64.zip',
	],
});
