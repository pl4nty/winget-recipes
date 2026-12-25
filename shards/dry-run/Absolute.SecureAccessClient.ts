export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.absolute.com/customers/support/windows-and-macos-client-files',
		regex:
			/href=["']https:\/\/downloads\.absolute\.com\/sa\/SecureAccess_client_(\d+(?:\.\d+)+)_x64_release\.msi["']/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://downloads.absolute.com/sa/SecureAccess_client_{version}_x64_release.msi',
		'https://downloads.absolute.com/sa/SecureAccess_client_{version}_arm64_release.msi',
	],
});
