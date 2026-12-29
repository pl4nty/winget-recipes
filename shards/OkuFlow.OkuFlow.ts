export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'okuflow',
		repo: 'okuflow-public',
	},
	urls: [
		'https://github.com/okuflow/okuflow-public/releases/download/v{version}/OkuFlow-{version}-x64.msi',
	],
});
