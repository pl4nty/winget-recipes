export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'benjibutten',
		repo: 'StreamDecky',
	},
	urls: [
		'https://github.com/benjibutten/StreamDecky/releases/download/v{version}/StreamDecky-{version}-win-x64.zip',
	],
});
