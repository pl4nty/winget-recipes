export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://education.ti.com/en/software/details/en/07D98697037A441A99F32AE940F9826F/ti-smartview-for-mathprint-calculators.html',
		regex:
			/smartview\/MathPrint\/(?<folder>[\d.]+)\/TI-SmartView-MP-(?<version>\d+(?:\.\d+)+)\.msi/,
	},
	urls: [
		'https://d13g8g4x8s9rc1.cloudfront.net/downloads/files/cdn/smartview/MathPrint/{captures.folder}/TI-SmartView-MP-{version}.msi',
	],
});
