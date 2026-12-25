export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Marchen-orz',
		repo: 'Sshairy',
	},
	urls: [
		'https://github.com/Marchen-orz/Sshairy/releases/download/v{version}/sshairy-{version}-windows-x64-setup.exe',
	],
});
