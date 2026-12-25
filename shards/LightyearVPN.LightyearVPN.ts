export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lightyearvpn',
		repo: 'LightyearVPN',
	},
	urls: [
		'https://github.com/lightyearvpn/LightyearVPN/releases/download/{github.rawTag}/LightyearVPN-Setup-{version}.exe',
	],
});
