export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yjmthu',
		repo: 'thunet',
	},
	urls: [
		'https://github.com/yjmthu/thunet/releases/download/v{version}/thunet-{version}-x64.msi',
	],
});
