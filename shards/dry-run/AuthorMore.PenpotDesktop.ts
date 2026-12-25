export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'author-more',
		repo: 'penpot-desktop',
	},
	urls: [
		'https://github.com/author-more/penpot-desktop/releases/download/v{version}/penpot-desktop-x64.exe',
		'https://github.com/author-more/penpot-desktop/releases/download/v{version}/penpot-desktop-arm64.exe',
	],
});
