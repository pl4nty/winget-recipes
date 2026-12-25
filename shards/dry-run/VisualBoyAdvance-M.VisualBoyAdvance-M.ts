export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'visualboyadvance-m',
		repo: 'visualboyadvance-m',
	},
	urls: [
		'https://github.com/visualboyadvance-m/visualboyadvance-m/releases/download/v{version}/visualboyadvance-m-Win-x86_64.zip',
		'https://github.com/visualboyadvance-m/visualboyadvance-m/releases/download/v{version}/visualboyadvance-m-Win-ARM64.zip',
	],
});
