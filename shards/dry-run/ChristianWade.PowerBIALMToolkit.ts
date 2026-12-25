export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'Analysis-Services',
	},
	urls: [
		'https://github.com/microsoft/Analysis-Services/releases/download/{version}/AlmToolkitSetup.msi',
	],
});
