export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://cdn.hms-networks.com/support/general-downloads',
		regex: /ixxat-cananalyser3-setup-(?<version>\d+(?:-\d+)+)\.zip/,
	},
	version: '{version|-|.}',
	urls: [
		'https://hmsnetworks.blob.core.windows.net/nlw/docs/default-source/products/ixxat/monitored/software-and-tools/ixxat-cananalyser3-setup-{captures.version}.zip',
	],
});
