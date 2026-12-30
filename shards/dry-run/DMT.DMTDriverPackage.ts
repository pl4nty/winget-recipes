export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dmt.dk/software-downloads.html',
		regex:
			/uploads\/(?<path>[\d\/]+)\/dmt_driver_package_v(?<version>\d+(?:\.\d+)+)__64_bit__installer\.msi/,
	},
	urls: [
		'https://www.dmt.dk/uploads/{captures.path}/dmt_driver_package_v{version}__64_bit__installer.msi',
	],
});
