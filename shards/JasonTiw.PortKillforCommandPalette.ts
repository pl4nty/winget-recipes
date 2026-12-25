export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasontiw',
		repo: 'PowerToysCommandPalettePortKill',
	},
	urls: [
		'https://github.com/jasontiw/PowerToysCommandPalettePortKill/releases/download/{github.rawTag}/JasonTiw.PortKillforCommandPalette_{version}_Bundle.Msixbundle',
	],
});
