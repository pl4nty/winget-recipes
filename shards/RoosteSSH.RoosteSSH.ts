export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rooste-ssh',
		repo: 'rooste-ssh',
	},
	urls: [
		'https://github.com/rooste-ssh/rooste-ssh/releases/download/v{version}/rooste-ssh-{version}-x64.msi',
	],
});
