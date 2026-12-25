export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://eternallybored.org/misc/wget/',
		regex: /href="(?<version>\d+(?:\.\d+)+)\/64\/wget\.exe"/i,
	},
	urls: [
		{
			url: 'https://eternallybored.org/misc/wget/{version}/64/wget.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://eternallybored.org/misc/wget/{version}/32/wget.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
