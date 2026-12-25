export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DHuryn',
		repo: 'CellShell',
	},
	urls: ['https://github.com/DHuryn/CellShell/releases/download/{github.rawTag}/CellShell.exe'],
});
