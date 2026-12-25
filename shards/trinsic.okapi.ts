export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dentity-Development',
		repo: 'okapi',
	},
	urls: [
		'https://github.com/Dentity-Development/okapi/releases/download/v{version}/okapi-{version}-x86_64.msi',
	],
});
