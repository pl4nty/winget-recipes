export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		{
			url: 'https://cjwdev.com/Software/ProcPrompt/ProcPrompt.zip',
			overrides: {
				Architecture: 'x86',
			},
			nestedInstallerMatches: ['ProcessPrompt.exe'],
		},
	],
});
