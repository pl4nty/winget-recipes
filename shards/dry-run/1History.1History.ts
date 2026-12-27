export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'localfirstapp',
		repo: '1History',
	},
	urls: [
		'https://github.com/localfirstapp/1History/releases/download/v{version}/onehistory-v{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/localfirstapp/1History/releases/download/v{version}/onehistory-v{version}-aarch64-pc-windows-msvc.zip',
	],
});
