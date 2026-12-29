export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LambdaBytes',
		repo: 'sping',
	},
	urls: [
		'https://github.com/LambdaBytes/sping/releases/download/v{version}/sping-v{version}-windows-x86_64.exe',
	],
});
