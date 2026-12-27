export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'QuestPackageManager',
		repo: 'QPM.CLI',
	},
	urls: [
		'https://github.com/QuestPackageManager/QPM.CLI/releases/download/{github.rawTag}/qpm-windows-x64.zip',
		'https://github.com/QuestPackageManager/QPM.CLI/releases/download/{github.rawTag}/qpm-windows-arm64.zip',
	],
});
