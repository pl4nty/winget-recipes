export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'benjibutten',
		repo: 'MicMixer',
	},
	urls: [
		'https://github.com/benjibutten/MicMixer/releases/download/v{version}/MicMixer-{version}-win-x64.zip',
	],
});
