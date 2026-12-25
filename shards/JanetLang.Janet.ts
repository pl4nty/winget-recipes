export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'janet-lang',
		repo: 'janet',
	},
	urls: [
		'https://github.com/janet-lang/janet/releases/download/{github.rawTag}/janet-{version}-windows-x64-installer.msi',
	],
});
