export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'looptroop-ai',
		repo: 'LoopTroop',
	},
	urls: [
		'https://github.com/looptroop-ai/LoopTroop/releases/download/v{version}/looptroop-{version}-win-x64.zip',
	],
});
