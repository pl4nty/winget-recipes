export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lucianbumb',
		repo: 'MarkdownViewer',
	},
	urls: [
		'https://github.com/lucianbumb/MarkdownViewer/releases/download/{github.rawTag}/Markdown.Viewer.Setup.{version}.exe',
	],
});
