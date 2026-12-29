export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'devutku',
		repo: 'akinci',
	},
	urls: [
		'https://github.com/devutku/akinci/releases/download/v{version}/Akinci-Setup-{version}.exe',
	],
});
