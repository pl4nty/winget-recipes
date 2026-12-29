export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tannerhelland',
		repo: 'PhotoDemon',
	},
	urls: [
		{
			url: 'https://github.com/tannerhelland/PhotoDemon/releases/download/v{version}/PhotoDemon-{version}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
