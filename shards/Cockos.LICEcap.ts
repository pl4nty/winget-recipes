export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cockos.com/licecap/',
		regex:
			/href="licecap(?<file>\d+)-install\.exe">LICEcap v(?<version>\d+(?:\.\d+)+) for Windows/i,
	},
	urls: ['https://www.cockos.com/licecap/licecap{captures.file}-install.exe'],
});
