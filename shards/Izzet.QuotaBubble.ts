export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'izzet',
		repo: 'quotabubble',
	},
	urls: [
		'https://github.com/izzet/quotabubble/releases/download/{github.rawTag}/QuotaBubble-windows-x64.zip',
	],
});
