export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/AFCFF2853BC34DEFB4C0B8B156F92404/ti-nspirecx_pc_full.html',
		regex: /ti-nspire\/(?<folder>[\d.]+)\/TINspireCXStudentSoftware-(?<version>\d+(?:\.\d+)+)\.msi/,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/ti-nspire/{captures.folder}/TINspireCXStudentSoftware-{version}.msi',
	],
});
