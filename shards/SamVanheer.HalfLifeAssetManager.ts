export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SamVanheer',
		repo: 'HalfLifeAssetManager',
		tagRegex: /^HLAM-V/,
	},
	urls: [
		'https://github.com/SamVanheer/HalfLifeAssetManager/releases/download/{github.rawTag}/HalfLifeAssetManagerInstaller.exe',
	],
});
