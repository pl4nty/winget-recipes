export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DrummerSi',
		repo: 'TaskSeparator11',
	},
	urls: [
		{
			url: 'https://github.com/DrummerSi/TaskSeparator11/releases/download/{github.rawTag}/TaskSplitter11.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
