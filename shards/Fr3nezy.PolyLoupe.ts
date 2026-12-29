export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Fr3nezy',
		repo: 'polyloupe',
	},
	urls: [
		'https://github.com/Fr3nezy/polyloupe/releases/download/v{version}/PolyLoupe-Setup-{version}.exe',
	],
});
