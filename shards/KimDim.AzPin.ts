export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lfmundim',
		repo: 'AzPin',
	},
	urls: [
		'https://github.com/lfmundim/AzPin/releases/download/{github.rawTag}/AzPin-Windows-{version}-Installer.msi',
	],
});
