export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'camunda',
		repo: 'camunda-modeler',
	},
	urls: [
		{
			url: 'https://github.com/camunda/camunda-modeler/releases/download/v{version}/camunda-modeler-{version}-win-x64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
