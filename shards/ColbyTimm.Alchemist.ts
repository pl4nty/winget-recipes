export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'colbytimm',
		repo: 'Alchemist',
	},
	urls: [
		'https://github.com/colbytimm/Alchemist/releases/download/v{version}/alchemist_{version}_windows_arm64.zip',
		'https://github.com/colbytimm/Alchemist/releases/download/v{version}/alchemist_{version}_windows_amd64.zip',
	],
});
