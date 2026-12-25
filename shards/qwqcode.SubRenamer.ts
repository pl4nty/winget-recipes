export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qwqcode',
		repo: 'SubRenamer',
	},
	urls: [
		{
			url: 'https://github.com/qwqcode/SubRenamer/releases/download/{github.rawTag}/SubRenamer_windows_amd64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
