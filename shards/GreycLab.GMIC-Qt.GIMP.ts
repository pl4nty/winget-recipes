export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://gmic.eu/download.html',
		regex: /windows\/gmic_(?<version>\d+(?:\.\d+)+)_gimp(?<gimp>3[\d.]*)_win64\.exe/i,
	},
	urls: [
		{
			url: 'https://gmic.eu/get_file.php?file=windows/gmic_{version}_gimp{captures.gimp}_win64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
