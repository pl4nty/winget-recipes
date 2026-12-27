export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://eid.belgium.be/en/download/35/license',
		regex:
			/href=["']https:\/\/eid\.belgium\.be\/sites\/default\/files\/software\/BeidMW_64_(?<version>(?<release>\d+\.\d+)\.\d+\.(?<build>\d+))\.msi["']/i,
	},
	version: '{captures.release}.{captures.build}',
	urls: ['https://eid.belgium.be/sites/default/files/software/BeidMW_64_{version}.msi'],
});
