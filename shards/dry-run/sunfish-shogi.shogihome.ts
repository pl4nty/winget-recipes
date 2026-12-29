export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sunfish-shogi',
		repo: 'shogihome',
	},
	urls: [
		{
			url: 'https://github.com/sunfish-shogi/shogihome/releases/download/v{version}/release-v{version}-win.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
