export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Inukollu',
		repo: 'screenmirror-site',
	},
	urls: [
		'https://github.com/Inukollu/screenmirror-site/releases/download/{github.rawTag}/ScreenMirror-{version}-win-x64.msi',
	],
});
