export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'http://download.deluge-torrent.org/windows/',
		regex: /deluge-(\d+(?:\.\d+)+)-win64-setup\.exe"/i,
	},
	urls: [
		'http://download.deluge-torrent.org/windows/deluge-{version}-win32-setup.exe',
		'http://download.deluge-torrent.org/windows/deluge-{version}-win64-setup.exe',
	],
});
