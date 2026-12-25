export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LaurentRDC',
		repo: 'pandoc-plot',
	},
	urls: [
		'https://github.com/LaurentRDC/pandoc-plot/releases/download/{version}/pandoc-plot-wininst-x86_64.exe',
	],
});
