export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JamesCJ60',
		repo: 'Universal-x86-Tuning-Utility',
	},
	urls: [
		{
			url: 'https://github.com/JamesCJ60/Universal-x86-Tuning-Utility/releases/download/{github.rawTag}/Universal.x86.Tuning.Utility.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
