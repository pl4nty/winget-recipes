export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BleuBleu',
		repo: 'FamiStudio',
	},
	urls: [
		{
			url: 'https://github.com/BleuBleu/FamiStudio/releases/download/{version}/FamiStudio{version|.|}-WinPortableExe.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/BleuBleu/FamiStudio/releases/download/{version}/FamiStudio{version|.|}-WinInstaller.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
