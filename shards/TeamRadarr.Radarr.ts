export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Radarr',
		repo: 'Radarr',
	},
	urls: [
		'https://github.com/Radarr/Radarr/releases/download/{github.rawTag}/Radarr.master.{version}.windows-core-x86-installer.exe',
		'https://github.com/Radarr/Radarr/releases/download/{github.rawTag}/Radarr.master.{version}.windows-core-x64-installer.exe',
	],
});
