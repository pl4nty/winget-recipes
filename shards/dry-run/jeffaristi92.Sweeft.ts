export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jeffaristi92',
		repo: 'Sweeft',
	},
	urls: [
		'https://github.com/jeffaristi92/Sweeft/releases/download/v{version}/sweeft-{version}-win-x64.zip',
	],
});
