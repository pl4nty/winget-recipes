export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kiwix',
		repo: 'kiwix-js-pwa',
		method: 'api-sort',
		tagRegex: /^v(?=\d+(?:\.\d+)+$)/,
	},
	urls: [
		'https://github.com/kiwix/kiwix-js-pwa/releases/download/{github.rawTag}/Kiwix-JS-Electron-{github.version}-E.appx',
	],
	version: '{version}.0',
});
