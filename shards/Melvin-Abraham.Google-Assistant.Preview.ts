export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Melvin-Abraham',
		repo: 'Google-Assistant-Unofficial-Desktop-Client',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/Melvin-Abraham/Google-Assistant-Unofficial-Desktop-Client/releases/download/v{version}/Google_Assistant-Setup-{version}.exe',
	],
});
