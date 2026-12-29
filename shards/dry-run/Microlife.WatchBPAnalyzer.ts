export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.microlife.com/support/software-professional-products',
		regex:
			/(?<build>\d+)\/download\/WatchBP%20Analyzer%20v(?<version>\d+(?:\.\d+)+)%20Installer%(?<part2>\d+)\.exe/i,
	},
	urls: [
		'https://www.microlife.com/media/{captures.build}/download/WatchBP%20Analyzer%20v{version}%20Installer%{captures.part2}.exe',
	],
});
