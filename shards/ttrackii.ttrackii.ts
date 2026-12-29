export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ttrackii',
		repo: 'ttrackii-cli',
	},
	urls: [
		'https://github.com/ttrackii/ttrackii-cli/releases/download/v{version}/ttrackii-cli-x86_64-pc-windows-msvc.msi',
	],
});
