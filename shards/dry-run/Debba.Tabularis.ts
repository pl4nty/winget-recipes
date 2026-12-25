export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TabularisDB',
		repo: 'tabularis',
	},
	urls: [
		'https://github.com/TabularisDB/tabularis/releases/download/v{version}/tabularis_{version}_winget_x64-setup.exe',
	],
});
