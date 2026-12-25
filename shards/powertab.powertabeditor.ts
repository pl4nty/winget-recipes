export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'powertab',
		repo: 'powertabeditor',
	},
	urls: [
		'https://github.com/powertab/powertabeditor/releases/download/{github.rawTag}/powertabeditor-windows-{version}.exe',
	],
});
