export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'simonsystem609',
		repo: 'ExcelsisViewer',
		tagRegex: /^excelsis-view-v/,
	},
	urls: [
		'https://github.com/simonsystem609/ExcelsisViewer/releases/download/{github.rawTag}/ExcelsisView-Setup-{version}.exe',
	],
});
