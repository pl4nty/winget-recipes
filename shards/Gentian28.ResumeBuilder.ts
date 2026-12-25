export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gentian28',
		repo: 'resume-builder',
	},
	urls: [
		{
			url: 'https://github.com/Gentian28/resume-builder/releases/download/{github.rawTag}/ResumeBuilder-win-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
