export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gentian28',
		repo: 'pgp-utility',
	},
	urls: [
		{
			url: 'https://github.com/Gentian28/pgp-utility/releases/download/{github.rawTag}/PgpUtility-win-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
