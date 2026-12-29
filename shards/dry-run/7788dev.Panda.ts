export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '7788dev',
		repo: 'PandaTv',
	},
	urls: [
		'https://github.com/7788dev/PandaTv/releases/download/v{version}/Panda-{version}-Setup.exe',
	],
});
