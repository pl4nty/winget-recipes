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
	'Kiwix.WikiMed': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kiwix',
			repo: 'kiwix-js-pwa',
			method: 'api-list',
			tagRegex: /-WikiMed$/,
		},
		version: '{version}.0',
		urls: [
			'https://s3.eu-west-2.wasabisys.com/org-kiwix-download.branded-apps/WikiMed/v{version}/WikiMed%20by%20Kiwix%20{version}-E.appx',
		],
	}),
	'Kiwix.WikiMed.Electron': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kiwix',
			repo: 'kiwix-js-pwa',
			method: 'api-list',
			tagRegex: /-WikiMed$/,
		},
		version: '{version}-E',
		urls: [
			'https://s3.eu-west-2.wasabisys.com/org-kiwix-download.branded-apps/WikiMed/v{version}/WikiMed%20by%20Kiwix%20Web%20Setup%20{version}-E.exe',
		],
	}),
	'Kiwix.Wikivoyage': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'kiwix',
			repo: 'kiwix-js-pwa',
			method: 'api-list',
			tagRegex: /-Wikivoyage$/,
			perPage: 100,
		},
		urls: [
			'https://github.com/kiwix/kiwix-js-pwa/releases/download/{github.rawTag}/Wikivoyage-by-Kiwix-{version}-E.appx',
		],
		version: '{version}.0',
	}),
	'Kiwix.Wikivoyage.Electron': defineShard({
		strategy: 'github-release',
		version: {
			source: 'product',
		},
		github: {
			owner: 'kiwix',
			repo: 'kiwix-js-pwa',
			method: 'api-latest',
			assetRegex:
				/^(?:Wikivoyage\-by\-Kiwix\-Setup\-\d+\.\d+\.\d+\-E\.exe|Wikivoyage\-by\-Kiwix\-\d+\.\d+\.\d+\-E\.appx)$/i,
		},
	}),
};
