export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jcardama',
		repo: 'LeopardWM',
	},
	urls: [
		'https://github.com/jcardama/LeopardWM/releases/download/v{version}/LeopardWM-{version}-x86_64.msi',
		'https://github.com/jcardama/LeopardWM/releases/download/v{version}/LeopardWM-{version}-arm64.msi',
	],
});
