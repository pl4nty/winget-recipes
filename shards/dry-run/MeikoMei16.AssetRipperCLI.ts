export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MeikoMei16',
		repo: 'AssetRipper-CLI',
	},
	urls: [
		'https://github.com/MeikoMei16/AssetRipper-CLI/releases/download/v{version}/AssetRipper-CLI-win-x64.zip',
	],
});
