export default {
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
