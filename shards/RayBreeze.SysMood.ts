export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RayBreeze',
		repo: 'SysMood',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/RayBreeze/SysMood/releases/download/{github.rawTag}/SysMood-Setup-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
