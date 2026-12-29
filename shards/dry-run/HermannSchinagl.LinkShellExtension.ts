export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://schinagl.priv.at/nt/hardlinkshellext/hardlinkshellext.html',
		regex: /,\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://schinagl.priv.at/nt/hardlinkshellext/save/{version|.|}/HardLinkShellExt_X64.exe',
		'https://schinagl.priv.at/nt/hardlinkshellext/save/{version|.|}/HardLinkShellExt_win32.exe',
	],
});
