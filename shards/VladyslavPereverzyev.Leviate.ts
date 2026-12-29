export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vladpereverzyev',
		repo: 'leviate',
	},
	urls: [
		'https://github.com/vladpereverzyev/leviate/releases/download/v{version}/leviate-{version}-windows-x64.exe',
	],
});
