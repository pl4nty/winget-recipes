export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://atari.org.pl/PLus/downloads_us.htm',
		regex: /files\/Atari800Win PLus (\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://atari.org.pl/PLus/files/Atari800Win%20PLus%20{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://atari.org.pl/PLus/files/Atari800Win%20PLus%20{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
