export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RakTikoo',
		repo: 'handoff-reconciler',
	},
	urls: [
		'https://github.com/RakTikoo/handoff-reconciler/releases/download/v{version}/handoff-reconciler.exe',
	],
});
