export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nilbuild',
		repo: 'pennywise',
	},
	urls: [
		'https://github.com/nilbuild/pennywise/releases/download/{github.rawTag}/pennywise-setup-{version}.exe',
	],
});
