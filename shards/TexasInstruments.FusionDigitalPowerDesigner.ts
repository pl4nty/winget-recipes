export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ti.com/tool/FUSION_DIGITAL_POWER_DESIGNER',
		regex: /<span>Version: (?<version>\d+\.\d+\.\d+)<\/span>/i,
	},
	urls: [
		{
			url: 'https://software-dl.ti.com/analog/analog_public_sw/fusion/TI-Fusion-Digital-Power-Designer-{version}.zip',
			nestedInstallerMatches: ['TI-Fusion-Digital-Power-Designer-'],
		},
	],
});
