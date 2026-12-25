export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lidarr',
		repo: 'Lidarr',
	},
	urls: [
		'https://github.com/Lidarr/Lidarr/releases/download/v{version}/Lidarr.master.{version}.windows-core-x86-installer.exe',
		'https://github.com/Lidarr/Lidarr/releases/download/v{version}/Lidarr.master.{version}.windows-core-x64-installer.exe',
	],
});
