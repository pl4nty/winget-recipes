export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/B993F3BD97D94D7EA35E5D514DD57FB5/ti-nspirecx-tps_sda.html',
		regex:
			/ti-nspire\/(?<folder>[\d.]+)\/TINspireCXPremiumTeacherSoftware-(?<version>\d+(?:\.\d+)+)\.msi/,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/ti-nspire/{captures.folder}/TINspireCXPremiumTeacherSoftware-{version}.msi',
	],
});
