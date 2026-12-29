export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'farman20ali',
		repo: 'kport',
	},
	urls: [
		'https://github.com/farman20ali/kport/releases/download/v{version}/kport-{version}-setup.exe',
	],
});
