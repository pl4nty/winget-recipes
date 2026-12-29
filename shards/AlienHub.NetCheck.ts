export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'farman20ali',
		repo: 'netcheck',
	},
	urls: [
		'https://github.com/farman20ali/netcheck/releases/download/v{version}/netcheck-{version}-setup.exe',
	],
});
