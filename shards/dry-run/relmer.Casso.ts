export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'relmer',
		repo: 'Casso',
	},
	urls: [
		'https://github.com/relmer/Casso/releases/download/{github.rawTag}/Casso-{version}.msixbundle',
	],
});
