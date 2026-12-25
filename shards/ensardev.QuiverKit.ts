export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ensardev',
		repo: 'quiverkit',
	},
	urls: [
		'https://github.com/ensardev/quiverkit/releases/download/{github.rawTag}/QuiverKit_{version}_x64-setup.exe',
		'https://github.com/ensardev/quiverkit/releases/download/{github.rawTag}/QuiverKit_{version}_x64_en-US.msi',
	],
});
