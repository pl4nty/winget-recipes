export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KirillOsenkov',
		repo: 'MSBuildStructuredLog',
	},
	urls: [
		'https://github.com/KirillOsenkov/MSBuildStructuredLog/releases/download/v{version}/MSBuildStructuredLogSetup.exe',
	],
});
