export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webrecorder',
		repo: 'replayweb.page',
	},
	urls: [
		'https://github.com/webrecorder/replayweb.page/releases/download/v{version}/ReplayWeb.page-{version}.exe',
	],
});
