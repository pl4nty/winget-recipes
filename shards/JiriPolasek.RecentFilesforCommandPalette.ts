export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jiripolasek',
		repo: 'RecentFilesExtension',
	},
	urls: [
		'https://github.com/jiripolasek/RecentFilesExtension/releases/download/v{version}/JiriPolasek.RecentFilesforCommandPalette_{version}.0_x64__15b1mzc2p8w76.Msix',
		'https://github.com/jiripolasek/RecentFilesExtension/releases/download/v{version}/JiriPolasek.RecentFilesforCommandPalette_{version}.0_arm64__15b1mzc2p8w76.Msix',
	],
});
