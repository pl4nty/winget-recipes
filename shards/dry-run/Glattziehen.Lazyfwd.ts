export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'glattziehen',
		repo: 'lazyfwd',
	},
	urls: [
		'https://github.com/glattziehen/lazyfwd/releases/download/v{version}/lazyfwd_{version}_windows_amd64.zip',
		'https://github.com/glattziehen/lazyfwd/releases/download/v{version}/lazyfwd_{version}_windows_arm64.zip',
	],
});
