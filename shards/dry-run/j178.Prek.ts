export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'j178',
		repo: 'prek',
	},
	urls: [
		'https://github.com/j178/prek/releases/download/v{version}/prek-x86_64-pc-windows-msvc.zip',
		'https://github.com/j178/prek/releases/download/v{version}/prek-aarch64-pc-windows-msvc.zip',
	],
});
