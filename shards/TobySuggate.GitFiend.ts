export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GitFiend',
		repo: 'Support',
	},
	urls: [
		'https://github.com/GitFiend/Support/releases/download/v{version}/GitFiend.Setup.{version}.exe',
	],
});
