export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PadWorld-Entertainment',
		repo: 'worldofpadman',
	},
	urls: [
		{
			url: 'https://github.com/PadWorld-Entertainment/worldofpadman/releases/download/{github.rawTag}/wop-{version}-installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
