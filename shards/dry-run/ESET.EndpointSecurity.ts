export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gwc.eset.com/v1/product/11',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.eset.com/com/eset/apps/business/ees/windows/v13/{version}/ees_nt64.msi',
		'https://download.eset.com/com/eset/apps/business/ees/windows/v13/{version}/ees_arm64.msi',
	],
});
