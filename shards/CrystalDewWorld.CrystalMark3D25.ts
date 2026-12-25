export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/crystalmark3d25/rss',
		regex:
			/\/crystalmark3d25\/files\/(\d+(?:\.\d+)+)\/CrystalMark3D25_\d+(?:_\d+)+\.exe\/download/i,
	},
	urls: [
		{
			url: 'https://sourceforge.net/projects/crystalmark3d25/files/{version}/CrystalMark3D25_{version|.|_}.exe/download',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
