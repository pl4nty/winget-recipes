export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.creality.com/pages/download-software',
		regex: /(?<build>[0-9a-f]+)\/CrealityScan_win_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://file2-cdn.creality.com/file/{captures.build}/CrealityScan_win_{version}.exe',
		'https://file-cdn.creality.com/file/{captures.build}/CrealityScan_win_{version}.exe',
	],
});
