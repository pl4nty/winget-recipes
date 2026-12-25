export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yunho-c',
		repo: 'oimg',
	},
	urls: [
		'https://github.com/yunho-c/oimg/releases/download/v{version}/OIMG-{version}-windows-x64-setup.exe',
	],
});
