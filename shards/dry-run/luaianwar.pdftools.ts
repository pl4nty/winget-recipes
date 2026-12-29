export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LoayCpp',
		repo: 'Pdf-Tools-Csharp',
	},
	urls: [
		{
			url: 'https://github.com/LoayCpp/Pdf-Tools-Csharp/releases/download/v{version}/PDF.Tools.setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
