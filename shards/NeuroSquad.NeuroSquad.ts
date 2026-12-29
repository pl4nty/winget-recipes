export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glmn-ai',
		repo: 'neurosquad-releases',
	},
	urls: [
		'https://github.com/glmn-ai/neurosquad-releases/releases/download/v{version}/NeuroSquad-Setup.exe',
	],
});
