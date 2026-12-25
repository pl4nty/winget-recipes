export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'trellis-lab',
		repo: 'trellis',
	},
	urls: [
		'https://github.com/trellis-lab/trellis/releases/download/v{version}/trellis-v{version}-windows-x86_64.exe',
	],
});
