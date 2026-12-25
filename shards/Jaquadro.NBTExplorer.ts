export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jaquadro',
		repo: 'NBTExplorer',
	},
	version: '{version|-win|}.0',
	urls: [
		'https://github.com/jaquadro/NBTExplorer/releases/download/{github.rawTag}/NBTExplorer-{version|-win|}.msi',
	],
});
