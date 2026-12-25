export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Anjok07',
		repo: 'ultimatevocalremovergui',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/Anjok07/ultimatevocalremovergui/releases/download/{github.rawTag}/UVR_v{version}.0_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
