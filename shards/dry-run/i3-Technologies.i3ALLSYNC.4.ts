export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'display',
	},
	pageMatch: {
		url: 'https://updates.i3sw.i3-technologies.com/i3allsync4/transmitter/windows/windows_install.xml',
		regex: /i3ALLSYNC (?<release>4\.\d+)_(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		'https://updates.i3sw.i3-technologies.com/i3allsync4/transmitter/windows/i3ALLSYNC%20{captures.release}_{version}.msi',
	],
});
