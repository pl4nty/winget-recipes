export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Helvesec',
		repo: 'rmux',
	},
	urls: [
		'https://github.com/Helvesec/rmux/releases/download/{github.rawTag}/rmux-{version}-windows-x86_64.zip',
	],
});
