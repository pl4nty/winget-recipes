export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://eid.belgium.be/en/download/47/license',
		regex:
			/href=["']https:\/\/eid\.belgium\.be\/sites\/default\/files\/software\/BeidViewer(?:%20| )(?<version>(?<release>\d+\.\d+)\.\d+\.(?<build>\d+))\.msi["']/i,
	},
	version: '{captures.release}.{captures.build}',
	urls: ['https://eid.belgium.be/sites/default/files/software/BeidViewer%20{version}.msi'],
});
