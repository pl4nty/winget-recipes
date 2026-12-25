export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StruisICT',
		repo: 'InSearch',
	},
	urls: [
		'https://github.com/StruisICT/InSearch/releases/download/v{version}/InSearch-{version}-x86_64.msi',
	],
});
