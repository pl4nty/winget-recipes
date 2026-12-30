export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mdi1984',
		repo: 'graft',
	},
	urls: [
		'https://github.com/mdi1984/graft/releases/download/v{version}/Graft-{version}-x64-setup.exe',
	],
});
