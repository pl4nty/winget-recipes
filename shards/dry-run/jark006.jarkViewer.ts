export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jark006',
		repo: 'JarkViewer',
	},
	urls: ['https://github.com/jark006/JarkViewer/releases/download/v{version}/JarkViewer.exe'],
});
