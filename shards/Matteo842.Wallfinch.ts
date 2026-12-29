export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matteo842',
		repo: 'wallfinch-releases',
	},
	urls: [
		'https://github.com/Matteo842/wallfinch-releases/releases/download/v{version}/Wallfinch-Setup.exe',
	],
});
