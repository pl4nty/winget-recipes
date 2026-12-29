export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KrunchMuffin',
		repo: 'SimpleMarkdownViewer',
	},
	urls: [
		'https://github.com/KrunchMuffin/SimpleMarkdownViewer/releases/download/v{version}/SimpleMarkdownViewer-Setup-{version}.exe',
	],
});
