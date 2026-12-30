export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/F6A4DD4C150B4F63BE370EBFA15BCFEF/ti-smartview-ce-for-ti-84-plus-family-v6_0_3.html',
		regex: /smartview\/84ce\/(?<folder>[\d.]+)\/TI-SmartView-CE-84-(?<version>\d+(?:\.\d+)+)\.msi/,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/smartview/84ce/{captures.folder}/TI-SmartView-CE-84-{version}.msi',
	],
});
