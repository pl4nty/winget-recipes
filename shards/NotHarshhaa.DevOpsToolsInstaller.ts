export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NotHarshhaa',
		repo: 'DevOpsToolsInstaller',
	},
	urls: [
		'https://github.com/NotHarshhaa/DevOpsToolsInstaller/releases/download/{github.rawTag}/DevOpsToolsInstaller_x64_Setup.exe',
	],
});
