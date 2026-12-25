export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OptimiseHealth',
		repo: 'OptBP-Desktop-App',
	},
	urls: [
		'https://github.com/OptimiseHealth/OptBP-Desktop-App/releases/download/v{version}/OptimiseBP-{version}-NET10.exe',
	],
});
