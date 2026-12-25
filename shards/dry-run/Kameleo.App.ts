export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kameleo-io',
		repo: 'kameleo',
	},
	urls: [
		'https://github.com/kameleo-io/kameleo/releases/download/{version}/kameleo-{version}-win-x64-setup.exe',
	],
});
