export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martinrotter',
		repo: 'rssguard',
	},
	urls: [
		{
			url: 'https://github.com/martinrotter/rssguard/releases/download/{version}/rssguard-{version}-web-qt6-win10.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
