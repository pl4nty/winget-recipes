export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'metalbear-co',
		repo: 'mirrord',
	},
	urls: [
		{
			url: 'https://github.com/metalbear-co/mirrord/releases/download/{version}/mirrord.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
