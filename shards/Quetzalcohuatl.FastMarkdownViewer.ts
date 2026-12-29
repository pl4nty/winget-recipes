export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Quetzalcohuatl',
		repo: 'fastmarkdownviewer',
	},
	urls: [
		'https://github.com/Quetzalcohuatl/fastmarkdownviewer/releases/download/v{version}/FastMarkdownViewer-Setup-{version}.exe',
	],
});
