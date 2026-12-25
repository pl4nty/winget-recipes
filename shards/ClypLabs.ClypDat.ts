export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ClypLabs',
		repo: 'ClypDat',
	},
	urls: [
		'https://github.com/ClypLabs/ClypDat/releases/download/{github.rawTag}/ClypDat-Setup.exe',
		'https://github.com/ClypLabs/ClypDat/releases/download/{github.rawTag}/ClypDat-v{version}.msi',
	],
});
