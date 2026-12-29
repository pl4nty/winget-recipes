export default {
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
};
