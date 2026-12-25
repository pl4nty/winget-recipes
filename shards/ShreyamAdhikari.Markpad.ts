export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shreyam1008',
		repo: 'markpad',
	},
	urls: [
		{
			url: 'https://github.com/shreyam1008/markpad/releases/download/v{version}/markpad-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
