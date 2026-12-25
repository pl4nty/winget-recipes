export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kashamalasha',
		repo: 'nightscout-widget-electron',
	},
	urls: [
		'https://github.com/kashamalasha/nightscout-widget-electron/releases/download/{github.rawTag}/Owlet-{version}-win-x64.exe',
	],
});
