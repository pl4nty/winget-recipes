export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kefir500',
		repo: 'apk-icon-editor',
	},
	urls: [
		'https://github.com/kefir500/apk-icon-editor/releases/download/v{version}/apk-icon-editor_{version}.exe',
	],
});
