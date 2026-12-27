export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://sourceforge.net/projects/autotext/rss?path=/',
		regex: /\/autotext\/files\/AutoText%20(\d+(?:\.\d+)+)%20Setup\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/autotext/files/AutoText%20{version}%20Setup.exe/download',
	],
});
