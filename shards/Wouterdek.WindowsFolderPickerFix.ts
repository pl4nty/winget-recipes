export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Wouterdek',
		repo: 'WindowsFolderPickerFix',
	},
	urls: [
		{
			url: 'https://github.com/Wouterdek/WindowsFolderPickerFix/releases/download/v{version}/Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
