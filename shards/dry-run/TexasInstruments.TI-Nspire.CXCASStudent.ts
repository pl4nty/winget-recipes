export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/36BE84F974E940C78502AA47492887AB/ti-nspirecxcas_pc_full.html',
		regex:
			/ti-nspire\/(?<folder>[\d.]+)\/TINspireCXCASStudentSoftware-(?<version>\d+(?:\.\d+)+)\.msi/,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/ti-nspire/{captures.folder}/TINspireCXCASStudentSoftware-{version}.msi',
	],
});
