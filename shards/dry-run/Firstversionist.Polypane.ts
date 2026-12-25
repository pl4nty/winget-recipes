export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'firstversionist',
		repo: 'polypane',
	},
	urls: [
		'https://github.com/firstversionist/polypane/releases/download/v{version}/Polypane-Setup-{version}.exe',
	],
});
