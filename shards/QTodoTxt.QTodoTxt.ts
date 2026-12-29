export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QTodoTxt',
		repo: 'QTodoTxt',
	},
	urls: [
		{
			url: 'https://github.com/QTodoTxt/QTodoTxt/releases/download/{github.rawTag}/qtodotxt_{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
