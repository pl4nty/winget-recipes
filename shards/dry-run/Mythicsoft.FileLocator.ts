export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://www.mythicsoft.com/filelocatorpro/download/',
		regex:
			/\/\/download\.mythicsoft\.com\/flp\/(?<path>(?<version>\d+)\/[^\/"]+)\/filelocator_x64_msi_/i,
	},
	urls: [
		'https://download.mythicsoft.com/flp/{captures.path}/filelocator_x64_msi_{version}.zip',
		'https://download.mythicsoft.com/flp/{captures.path}/filelocator_x86_msi_{version}.zip',
	],
});
