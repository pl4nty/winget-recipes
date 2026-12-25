export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'geteduroam',
		repo: 'windows-app',
	},
	urls: [
		'https://github.com/geteduroam/windows-app/releases/download/{github.rawTag}/getgovroam.exe',
		{
			url: 'https://github.com/geteduroam/windows-app/releases/download/{github.rawTag}/getgovroam_arm.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
