export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gnucash',
		repo: 'gnucash',
	},
	urls: [
		'https://github.com/Gnucash/gnucash/releases/download/{version}/gnucash-{version}.setup.exe',
	],
});
