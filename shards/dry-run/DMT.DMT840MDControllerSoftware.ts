export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dmt.dk/software-downloads.html',
		regex:
			/uploads\/(?<path>[\d\/]+)\/dmt840md_controller_software_v(?<version>\d+(?:\.\d+)+)_installer\.msi/,
	},
	urls: [
		'https://www.dmt.dk/uploads/{captures.path}/dmt840md_controller_software_v{version}_installer.msi',
	],
});
