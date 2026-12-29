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
		'https://download.mythicsoft.com/flp/{version}/jbn.rqn2nJ6pyw/filelocator_x86_msi_{version}.zip',
		'https://download.mythicsoft.com/flp/{version}/jbn.rqn2nJ6pyw/filelocator_x64_msi_{version}.zip',
	],
});
