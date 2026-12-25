export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'marticliment',
		repo: 'SomePythonThings-Zip-Manager',
	},
	urls: [
		{
			url: 'https://github.com/marticliment/SomePythonThings-Zip-Manager/releases/download/{github.rawTag}/SomePythonThings.Zip.Manager.WinAll.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
