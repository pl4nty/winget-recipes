export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Odysseus56',
		repo: 'dictate-releases',
	},
	urls: [
		{
			url: 'https://github.com/Odysseus56/dictate-releases/releases/download/v{version}/AlphaDictate-Setup.exe',
			overrides: { Architecture: 'x64' },
		},
	],
});
