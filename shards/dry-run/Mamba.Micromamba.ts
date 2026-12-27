export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mamba-org',
		repo: 'micromamba-releases',
	},
	urls: [
		'https://github.com/mamba-org/micromamba-releases/releases/download/{version}/micromamba-win-64',
	],
});
