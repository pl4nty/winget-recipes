export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ncyxie',
		repo: 'Notepad-DOT-Qt',
	},
	urls: [
		{
			url: 'https://github.com/ncyxie/Notepad-DOT-Qt/releases/download/{github.rawTag}/Notepad_DOT_Qt_{github.rawTag}_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
