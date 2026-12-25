export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SideQuestVR',
		repo: 'EasyInstallerReleases',
	},
	urls: [
		'https://github.com/SideQuestVR/EasyInstallerReleases/releases/download/{github.rawTag}/SideQuest-Setup-{version}-x64-win.exe',
	],
});
