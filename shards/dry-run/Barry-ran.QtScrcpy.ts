export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'barry-ran',
		repo: 'QtScrcpy',
	},
	urls: [
		'https://github.com/barry-ran/QtScrcpy/releases/download/v{version}/QtScrcpy-win-x86-v{version}.zip',
		'https://github.com/barry-ran/QtScrcpy/releases/download/v{version}/QtScrcpy-win-x64-v{version}.zip',
	],
});
