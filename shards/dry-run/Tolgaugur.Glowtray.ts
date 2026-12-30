export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tolgaugur',
		repo: 'GlowTray',
	},
	urls: [
		'https://github.com/Tolgaugur/GlowTray/releases/download/v{version}/Glowtray.exe',
	],
});
