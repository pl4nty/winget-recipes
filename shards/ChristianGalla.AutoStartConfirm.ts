export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ChristianGalla',
		repo: 'AutoStartConfirm',
	},
	urls: [
		'https://github.com/ChristianGalla/AutoStartConfirm/releases/download/{github.rawTag}/AutoStartConfirmSetup_Standalone.msi',
	],
});
