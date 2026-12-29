export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Siba79',
		repo: 'CompareViewer',
	},
	urls: [
		'https://github.com/Siba79/CompareViewer/releases/download/v{version}/CompareViewer_{version|.|_}_win-x64.zip',
	],
});
