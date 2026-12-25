export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JPersson77',
		repo: 'LGTVCompanion',
	},
	urls: [
		'https://github.com/JPersson77/LGTVCompanion/releases/download/v{version}/LGTV.Companion.Setup.x64.msi',
		'https://github.com/JPersson77/LGTVCompanion/releases/download/v{version}/LGTV.Companion.Setup.ARM64.msi',
	],
});
