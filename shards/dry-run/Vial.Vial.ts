export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vial-kb',
		repo: 'vial-gui',
	},
	urls: [
		{
			url: 'https://github.com/vial-kb/vial-gui/releases/download/v{version}/Vial-v{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
