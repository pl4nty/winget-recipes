export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.myheritage.com/family-tree-builder/thank-you?source=ftb-overview',
		regex: /FamilyTreeBuilder\/family_tree_builder_(\d+)\.exe/i,
	},
	version: '8.0.0.{version}',
	urls: ['https://ftb.mhcache.com/FP/FamilyTreeBuilder/family_tree_builder_{version}.exe'],
});
