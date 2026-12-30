export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GiulianoSpaghetti',
		repo: 'CBriscola.WPF',
	},
	urls: [
		'https://github.com/GiulianoSpaghetti/CBriscola.WPF/releases/download/{github.rawTag}/CBriscolaWPF-{version}-amd64.msi',
	],
});
