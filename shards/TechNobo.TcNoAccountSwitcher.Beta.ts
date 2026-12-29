export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'TCNOco',
		repo: 'TcNo-Acc-Switcher',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^TcNo\.Account\.Switcher\.Installer\.exe$/i,
		perPage: 100,
	},
});
