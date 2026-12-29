export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://docs.azul.com/core/icedteaweb/itw-release-notes',
		regex: /-\d+-\d+-\d+-december-\d+-\d+">(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://cdn.azul.com/icedtea-web/azul-icedtea-web-{version}-28.win_i686.msi',
		'https://cdn.azul.com/icedtea-web/azul-icedtea-web-{version}-28.win_x64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.azul.com/core/icedteaweb/itw-release-notes',
	},
});
