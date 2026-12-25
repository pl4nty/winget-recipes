export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://wiki.gnome.org/Apps/EasyTAG',
		regex:
			/https:\/\/download\.gnome\.org\/binaries\/win32\/easytag\/(?<minor>\d+\.\d+)\/easytag-(?<version>\d+(?:\.\d+)+)-setup\.exe/i,
	},
	urls: [
		'https://download.gnome.org/binaries/win32/easytag/{captures.minor}/easytag-{version}-setup.exe',
	],
});
