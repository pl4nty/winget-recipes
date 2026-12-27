export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgth',
		repo: 'LittleBigMouse',
	},
	urls: [
		{
			url: 'https://github.com/mgth/LittleBigMouse/releases/download/v{version}/LittleBigMouse_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
