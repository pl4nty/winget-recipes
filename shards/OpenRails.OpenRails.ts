export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openrails',
		repo: 'openrails',
	},
	urls: [
		{
			url: 'https://github.com/openrails/openrails/releases/download/{github.rawTag}/Open.Rails.{version}.Setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
