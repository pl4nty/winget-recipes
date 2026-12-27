export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Anjok07',
		repo: 'ultimatevocalremovergui',
	},
	urls: [
		{
			url: 'https://github.com/Anjok07/ultimatevocalremovergui/releases/download/{github.rawTag}/UVR_v{version}_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
