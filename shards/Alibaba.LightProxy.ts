export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alibaba',
		repo: 'lightproxy',
	},
	urls: [
		'https://github.com/alibaba/lightproxy/releases/download/{github.rawTag}/LightProxy-Setup-{version}.exe',
	],
});
