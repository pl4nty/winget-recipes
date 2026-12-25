export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aroum',
		repo: 'che',
	},
	urls: [
		'https://github.com/aroum/che/releases/download/v{version}/che-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
