export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/9a891aaba96b407db2a1880624af5c1d/mcls2.zip',
			nestedInstallerMatches: ['MCLS2_Software_Package/Components/xPlatform/xPlatform_Setup.exe'],
		},
	],
	state: {
		source: 'value',
		value: '{version}',
	},
});
