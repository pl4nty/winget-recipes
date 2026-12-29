export default {
	'Kiwix.KiwixJS': defineShard({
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
	}),
	'Kiwix.KiwixJS.Electron': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kiwix',
			repo: 'kiwix-js-pwa',
			method: 'api-sort',
			tagRegex: /^v(?=\d+(?:\.\d+)+$)/,
		},
		urls: [
			'https://github.com/kiwix/kiwix-js-pwa/releases/download/{github.rawTag}/Kiwix-JS-Electron-Setup-{github.version}-E.exe',
		],
		version: '{version}-E',
	}),
};
