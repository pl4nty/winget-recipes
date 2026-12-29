export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sarmadiq9090-coder',
		repo: 'InstaWords',
	},
	urls: [
		'https://github.com/sarmadiq9090-coder/InstaWords/releases/download/v{version}/InstaWords_{version}_x64-portable.exe',
	],
});
