export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oracle',
		repo: 'visualvm',
	},
	urls: [
		{
			url: 'https://github.com/oracle/visualvm/releases/download/{github.rawTag}/visualvm_{version|.|}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
