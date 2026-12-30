export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/texniccenter/rss?path=/TeXnicCenter',
		regex: /TXCSetup_(?<release>\d+(?:\.\d+)+)Stable_x64\.exe\/download/,
	},
	version: '{captures.release} Stable',
	urls: [
		'https://sourceforge.net/projects/texniccenter/files/TeXnicCenter/{captures.release}%20Stable/TXCSetup_{captures.release}Stable_Win32.exe/download',
		'https://sourceforge.net/projects/texniccenter/files/TeXnicCenter/{captures.release}%20Stable/TXCSetup_{captures.release}Stable_x64.exe/download',
	],
});
