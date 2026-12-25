export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dblock',
		repo: 'excalc-rs',
	},
	urls: [
		'https://github.com/dblock/excalc-rs/releases/download/{github.rawTag}/excalc-{version}-x86_64.msi',
	],
});
