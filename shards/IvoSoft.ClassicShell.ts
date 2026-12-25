export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/classicshell/rss?path=/',
		regex: /\/Version (\d+\.\d+\.\d+) general release\/ClassicShellSetup_\d+_\d+_\d+\.exe\]/i,
	},
	urls: [
		'https://sourceforge.net/projects/classicshell/files/Version%20{version}%20general%20release/ClassicShellSetup_{version|.|_}.exe/download',
	],
});
