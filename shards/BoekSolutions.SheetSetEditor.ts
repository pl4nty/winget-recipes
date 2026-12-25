export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JohnBoek',
		repo: 'boeksolutions.sheetseteditor-releases',
	},
	urls: [
		'https://github.com/JohnBoek/boeksolutions.sheetseteditor-releases/releases/download/{github.rawTag}/SheetSetEditor-Setup.exe',
	],
});
