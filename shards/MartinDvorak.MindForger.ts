export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dvorka',
		repo: 'mindforger',
	},
	urls: [
		{
			url: 'https://github.com/dvorka/mindforger/releases/download/{version}/windows-installer-mindforger-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
