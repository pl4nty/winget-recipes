export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.elifulkerson.com/projects/tcping.php',
		regex: /download\.elifulkerson\.com\/files\/tcping\/(\d+(?:\.\d+)+)\//i,
	},
	urls: [
		{
			url: 'https://download.elifulkerson.com/files/tcping/{version}/tcping.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.elifulkerson.com/files/tcping/{version}/x64/tcping64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
