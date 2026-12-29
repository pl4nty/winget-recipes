export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/productinfo.htm',
		regex: /\bDevoAgentbin\.Version=(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://cdn.devolutions.net/download/DevolutionsAgent-{version}-x64.msi',
		'https://cdn.devolutions.net/download/DevolutionsAgent-{version}-arm64.msi',
	],
});
