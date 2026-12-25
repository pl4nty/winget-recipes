export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NatronGitHub',
		repo: 'Natron',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/NatronGitHub/Natron/releases/download/{github.rawTag}/Natron-{version}-Windows-x86_64.zip',
	],
});
