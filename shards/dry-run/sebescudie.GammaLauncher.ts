export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sebescudie',
		repo: 'GammaLauncher',
	},
	urls: [
		'https://github.com/sebescudie/GammaLauncher/releases/download/{version}/gammalauncher_{version}_win-x64_installer.exe',
		'https://github.com/sebescudie/GammaLauncher/releases/download/{version}/gammalauncher_{version}_win-arm64_installer.exe',
	],
});
