export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lazardjokovic',
		repo: 'discwright',
	},
	urls: [
		'https://github.com/lazardjokovic/discwright/releases/download/{github.rawTag}/DiscWright-{version}-setup.exe',
	],
});
