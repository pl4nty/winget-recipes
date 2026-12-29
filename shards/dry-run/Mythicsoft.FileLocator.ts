export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.mythicsoft.com/filelocator/download/',
		regex: /filelocator_x86_msi_(\d+)\.zip/i,
	},
	urls: [
		{
			url: 'https://download.mythicsoft.com/flp/{version}/jbn.rqn2nJ6pyw/filelocator_x86_msi_{version}.zip',
			nestedInstallerMatches: ['filelocator_x86_*.msi'],
		},
		{
			url: 'https://download.mythicsoft.com/flp/{version}/jbn.rqn2nJ6pyw/filelocator_x64_msi_{version}.zip',
			nestedInstallerMatches: ['filelocator_x64_*.msi'],
		},
	],
});
