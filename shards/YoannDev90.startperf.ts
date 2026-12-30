export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YoannDev90',
		repo: 'android-tools',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^startperf-x86_64-pc-windows-msvc\.zip$/i,
		perPage: 100,
	},
});
