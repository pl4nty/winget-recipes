export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Quiet-Signals-Lab',
		repo: 'RAG-Assistant-for-Zotero',
	},
	urls: [
		'https://github.com/Quiet-Signals-Lab/RAG-Assistant-for-Zotero/releases/download/v{version}/RAG.Assistant-{version}-win-x64.exe',
	],
});
