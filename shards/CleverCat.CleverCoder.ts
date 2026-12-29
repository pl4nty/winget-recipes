export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clevercat64',
		repo: 'clevercoder-releases',
	},
	urls: [
		'https://github.com/clevercat64/clevercoder-releases/releases/download/{version}/CleverCoder-win-Setup.exe',
	],
});
