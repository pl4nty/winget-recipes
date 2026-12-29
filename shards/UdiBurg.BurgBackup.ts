export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '007me',
		repo: 'BurgBackup',
	},
	urls: [
		'https://github.com/007me/BurgBackup/releases/download/v{version}/BurgBackup-{version}-x64.msi',
	],
});
