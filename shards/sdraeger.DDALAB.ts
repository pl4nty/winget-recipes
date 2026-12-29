export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sdraeger',
		repo: 'DDALAB',
	},
	urls: [
		'https://github.com/sdraeger/DDALAB/releases/download/v{version}/ddalab-x86_64-pc-windows-msvc.zip',
	],
});
