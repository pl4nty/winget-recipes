export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feraxhp',
		repo: 'grp',
	},
	urls: [
		'https://github.com/feraxhp/grp/releases/download/{github.rawTag}/grp-{version}-x86_64.msi',
	],
});
