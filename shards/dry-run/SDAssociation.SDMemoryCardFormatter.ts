export default defineShard({
	strategy: 'page-match',
	version: '{version}.{captures.minor}.{captures.patch}',
	pageMatch: {
		url: 'https://www.sdcard.org/downloads/formatter/sd-memory-card-formatter-for-windows-download/',
		regex: /SDCardFormatterv\d_WinEN_(?<version>\d)(?<minor>\d)(?<patch>\d)\.zip/i,
	},
	urls: [
		'https://www.sdcard.org/downloads/formatter/eula_windows/SDCardFormatterv{version}_WinEN_{version}{captures.minor}{captures.patch}.zip',
	],
});
