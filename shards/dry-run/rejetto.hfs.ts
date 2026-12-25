export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rejetto',
		repo: 'hfs',
	},
	urls: [
		'https://github.com/rejetto/hfs/releases/download/v{version}/hfs-windows-x64-{version}.zip',
	],
});
