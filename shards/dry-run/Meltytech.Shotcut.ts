export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mltframework',
		repo: 'shotcut',
	},
	urls: [
		'https://github.com/mltframework/shotcut/releases/download/v{version}/shotcut-win64-{version}.exe',
		{
			url: 'https://github.com/mltframework/shotcut/releases/download/v{version}/shotcut-win_ARM-{version}.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
