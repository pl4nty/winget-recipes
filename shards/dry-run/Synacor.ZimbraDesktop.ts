export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://files.zimbra.com/downloads/zxui/latest/latest.yml',
		regex:
			/(?<version>\d+(?:\.\d+)+)\/Zimbra_Desktop_\k<version>_(?<build>[0-9a-f]+)_(?<part2>\d+)\.exe/i,
	},
	urls: [
		'https://files.zimbra.com/downloads/zxui/{version}/Zimbra_Desktop_{version}_{captures.build}_{captures.part2}.exe',
	],
});
