export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KeyWorksRW',
		repo: 'wxUiEditor',
	},
	urls: [
		'https://github.com/KeyWorksRW/wxUiEditor/releases/download/{github.rawTag}/wxUiEditor-{version}-win64.exe',
	],
});
