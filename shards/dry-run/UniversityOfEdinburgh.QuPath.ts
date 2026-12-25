export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qupath',
		repo: 'qupath',
	},
	urls: [
		'https://github.com/qupath/qupath/releases/download/v{version}/QuPath-v{version}-Windows.msi',
	],
});
