export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vencord',
		repo: 'Vesktop',
	},
	urls: [
		'https://github.com/Vencord/Vesktop/releases/download/v{version}/Vesktop-Setup-{version}.exe',
	],
});
