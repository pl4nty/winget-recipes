export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'michalsarna',
		repo: 'baseCreator',
	},
	urls: [
		'https://github.com/michalsarna/baseCreator/releases/download/v{version}/basecreator-v{version}-windows-x86_64-setup.exe',
	],
});
