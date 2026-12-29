export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.samsung.com/ie/support/model/LS27CG552EUXEN/',
		regex: /(?<build>\d+)\/(?<part2>\d+)\/EasySettingMSIX64_V(?<version>\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://downloadcenter.samsung.com/content/SW/{captures.build}/{captures.part2}/EasySettingMSI_V{version}.msi',
		'https://downloadcenter.samsung.com/content/SW/{captures.build}/{captures.part2}/EasySettingMSIX64_V{version}.msi',
	],
});
