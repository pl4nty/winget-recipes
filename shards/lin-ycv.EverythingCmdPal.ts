export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lin-ycv',
		repo: 'EverythingCommandPalette',
	},
	urls: [
		'https://github.com/lin-ycv/EverythingCommandPalette/releases/download/{github.rawTag}/VictorLin.EverythingCP_{version}_x64__yazqh14evg2ve.Msix',
	],
});
