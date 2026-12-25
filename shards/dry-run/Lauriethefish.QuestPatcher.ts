export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Lauriethefish',
		repo: 'QuestPatcher',
	},
	urls: [
		'https://github.com/Lauriethefish/QuestPatcher/releases/download/{version}/QuestPatcher-windows.exe',
	],
});
