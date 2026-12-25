export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jiripolasek',
		repo: 'DevNumbersExtension',
	},
	urls: [
		'https://github.com/jiripolasek/DevNumbersExtension/releases/download/{github.rawTag}/JiriPolasek.DevNumbersforCommandPalette_{version}.0_arm64__15b1mzc2p8w76.Msix',
		'https://github.com/jiripolasek/DevNumbersExtension/releases/download/{github.rawTag}/JiriPolasek.DevNumbersforCommandPalette_{version}.0_x64__15b1mzc2p8w76.Msix',
	],
});
