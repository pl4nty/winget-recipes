export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'evilmartians',
		repo: 'lefthook',
	},
	urls: [
		'https://github.com/evilmartians/lefthook/releases/download/v{version}/lefthook_{version}_Windows_i386.exe',
		'https://github.com/evilmartians/lefthook/releases/download/v{version}/lefthook_{version}_Windows_x86_64.exe',
		'https://github.com/evilmartians/lefthook/releases/download/v{version}/lefthook_{version}_Windows_arm64.exe',
	],
});
