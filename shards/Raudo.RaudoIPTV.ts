export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'realpdro',
		repo: 'raudo-iptv-releases',
	},
	urls: [
		'https://github.com/realpdro/raudo-iptv-releases/releases/download/v{version}/Raudo-IPTV-Setup.exe',
	],
});
