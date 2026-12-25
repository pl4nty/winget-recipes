export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jontio',
		repo: 'JAERO',
	},
	urls: [
		{
			url: 'https://github.com/jontio/JAERO/releases/download/{github.rawTag}/jaero_{version}-dirty-1_win_x86_64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
