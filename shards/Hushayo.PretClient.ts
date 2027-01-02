export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hushayo',
		repo: 'PretClient',
	},
	urls: [
		'https://github.com/Hushayo/PretClient/releases/download/v{version}/PretClient-Setup.exe',
	],
});
