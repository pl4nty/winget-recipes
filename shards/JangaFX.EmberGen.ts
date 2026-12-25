export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://jangafx.com/software/embergen/download/',
		regex: /embergen\/installers\/windows\/embergen_(\d+(?:_\d+)+)_installer\.exe/i,
	},
	version: '{version|_|.}',
	urls: [
		{
			url: 'https://jangafx-software-files.s3.amazonaws.com/embergen/installers/windows/embergen_{version}_installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
