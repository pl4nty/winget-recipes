export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vivictorg',
		repo: 'vivictpp',
	},
	urls: [
		'https://github.com/vivictorg/vivictpp/releases/download/v{version}/vivictpp-v{version}.msi',
	],
});
