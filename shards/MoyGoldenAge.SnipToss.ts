export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moy339339',
		repo: 'SnipToss',
	},
	urls: [
		'https://github.com/Moy339339/SnipToss/releases/download/{github.rawTag}/SnipToss-{version}-win-x64-setup.exe',
	],
});
