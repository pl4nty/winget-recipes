export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'karlstav',
		repo: 'cava',
	},
	urls: [
		'https://github.com/karlstav/cava/releases/download/{github.rawTag}/cava_win_x64_install.msi',
	],
});
