export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Melvin-Abraham',
		repo: 'Google-Assistant-Unofficial-Desktop-Client',
	},
	urls: [
		'https://github.com/Melvin-Abraham/Google-Assistant-Unofficial-Desktop-Client/releases/download/{github.rawTag}/Google-Assistant-Setup-{version}.exe',
	],
});
