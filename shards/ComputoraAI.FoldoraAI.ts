export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'foldora-ai',
		repo: 'foldora-releases',
	},
	urls: [
		'https://github.com/foldora-ai/foldora-releases/releases/download/{version}/FoldoraAI-Setup-Windows.exe',
	],
});
