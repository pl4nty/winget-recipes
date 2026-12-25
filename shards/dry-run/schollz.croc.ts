export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'schollz',
		repo: 'croc',
	},
	urls: [
		'https://github.com/schollz/croc/releases/download/v{version}/croc_v{version}_Windows-32bit.zip',
		'https://github.com/schollz/croc/releases/download/v{version}/croc_v{version}_Windows-64bit.zip',
		'https://github.com/schollz/croc/releases/download/v{version}/croc_v{version}_Windows-ARM64.zip',
	],
});
