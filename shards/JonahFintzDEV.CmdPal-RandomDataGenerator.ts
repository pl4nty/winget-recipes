export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JonahFintzDev',
		repo: 'CommandPaletteRandomDataGenerator',
	},
	urls: [
		'https://github.com/JonahFintzDev/CommandPaletteRandomDataGenerator/releases/download/v{version}/JonahFintzDEV.CommandPalette-RandomDataGenerator_{version}_x64.Msix',
		'https://github.com/JonahFintzDev/CommandPaletteRandomDataGenerator/releases/download/v{version}/JonahFintzDEV.CommandPalette-RandomDataGenerator_{version}_arm64.Msix',
	],
});
