export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://help.realvnc.com/api/v2/help_center/en-us/sections/26441433034013/articles.json',
		regex: /"title":"RealVNC Connect (\d+(?:\.\d+)+)"/i,
	},
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: [
		{
			url: 'https://downloads.realvnc.com/download/file/realvnc-connect/RealVNC-Connect-{version}-Windows.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
