export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'obsproject',
		repo: 'obs-studio',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/obsproject/obs-studio/releases/download/{github.rawTag}/OBS-Studio-{github.rawTag}-Windows-x64-Installer.exe',
	],
});
