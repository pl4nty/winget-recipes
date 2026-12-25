export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'equalsraf',
		repo: 'neovim-qt',
	},
	urls: [
		'https://github.com/equalsraf/neovim-qt/releases/download/{github.rawTag}/neovim-qt-installer.msi',
	],
});
