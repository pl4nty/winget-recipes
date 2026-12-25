export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'snaildos',
		repo: 'StreamBop',
	},
	urls: [
		'https://github.com/snaildos/StreamBop/releases/download/{github.rawTag}/StreamBop-Setup-{version}.exe',
	],
});
