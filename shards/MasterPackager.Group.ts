export default {
	'MasterPackager.MasterPackager': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.masterpackager.com/download',
			regex: /\/installer\/mp\/(?<version>\d+(?:\.\d+)+)\/master_packager_suite_\k<version>\.msi/i,
		},
		urls: [
			'https://www.masterpackager.com/installer/mp/{version}/master_packager_suite_{version}.msi',
		],
	}),
	'MasterPackager.MasterPackagerDev': defineShard({
		strategy: 'sort-versions',
		sortVersions: {
			url: 'https://www.masterpackager.com/download',
			regex: /\/installer\/dev\/(\d+(?:\.\d+)+)\/mpdev_framework_dependent_x64_\1\.msi/i,
		},
		urls: [
			'https://www.masterpackager.com/installer/dev/{version}/mpdev_framework_dependent_x64_{version}.msi',
		],
	}),
};
