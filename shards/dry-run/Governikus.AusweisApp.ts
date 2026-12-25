export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Governikus',
		repo: 'AusweisApp',
	},
	urls: [
		'https://github.com/Governikus/AusweisApp/releases/download/{version}/AusweisApp-{version}-AMD64.msi',
	],
});
