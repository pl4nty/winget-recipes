export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'morganzwest',
		repo: 'hsemulator',
	},
	urls: [
		'https://github.com/morganzwest/hsemulator/releases/download/v{version}/hsemulate-{version}-windows-x64-installer.exe',
	],
});
