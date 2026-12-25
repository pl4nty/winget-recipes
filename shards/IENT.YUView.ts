export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IENT',
		repo: 'YUView',
	},
	urls: [
		{
			url: 'https://github.com/IENT/YUView/releases/download/{github.rawTag}/YUView-windows-2022.zip',
			nestedInstallerMatches: ['YUView.exe'],
		},
		{
			url: 'https://github.com/IENT/YUView/releases/download/{github.rawTag}/YUView-windows-11-vs2026-arm.zip',
			overrides: {
				Architecture: 'arm64',
			},
			nestedInstallerMatches: ['YUView.exe'],
		},
	],
});
