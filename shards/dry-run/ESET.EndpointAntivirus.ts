export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gwc.eset.com/v1/product/22',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.eset.com/com/eset/apps/business/eea/windows/v13/{version}/eea_nt64.msi',
		'https://download.eset.com/com/eset/apps/business/eea/windows/v13/{version}/eea_arm64.msi',
	],
});
