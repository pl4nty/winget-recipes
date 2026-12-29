export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AlinTibi',
		repo: 'PDFToolboxWindows',
	},
	urls: [
		'https://github.com/AlinTibi/PDFToolboxWindows/releases/download/v{version}/PDFToolbox-v{version}-win-x64.zip',
	],
});
