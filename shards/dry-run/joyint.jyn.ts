export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joyint',
		repo: 'jyn',
	},
	urls: [
		'https://github.com/joyint/jyn/releases/download/v{version}/jyn-cli-x86_64-pc-windows-msvc.zip',
	],
});
