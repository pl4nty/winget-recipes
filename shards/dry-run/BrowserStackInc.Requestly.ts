export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'requestly',
		repo: 'http-interceptor-desktop-app',
	},
	urls: [
		'https://github.com/requestly/http-interceptor-desktop-app/releases/download/v{version}/Requestly-Setup-{version}.exe',
	],
});
