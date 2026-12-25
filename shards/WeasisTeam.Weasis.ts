export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nroduit',
		repo: 'Weasis',
	},
	urls: [
		'https://github.com/nroduit/Weasis/releases/download/v{version}/Weasis-{version}-x86-64.msi',
		'https://github.com/nroduit/Weasis/releases/download/v{version}/Weasis-{version}-x86-64.msi',
	],
});
