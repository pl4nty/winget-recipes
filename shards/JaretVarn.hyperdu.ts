export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jav76',
		repo: 'hyperdu',
	},
	urls: [
		'https://github.com/jav76/hyperdu/releases/download/v{version}/hyperdu-win-x86.zip',
		'https://github.com/jav76/hyperdu/releases/download/v{version}/hyperdu-win-x64.zip',
	],
});
