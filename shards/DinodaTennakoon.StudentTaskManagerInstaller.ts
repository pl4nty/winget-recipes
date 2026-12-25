export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dinodatennakoon',
		repo: 'StudentTaskManager',
	},
	urls: [
		'https://github.com/dinodatennakoon/StudentTaskManager/releases/download/{github.rawTag}/StudentTaskManagerInstaller.msi',
	],
});
