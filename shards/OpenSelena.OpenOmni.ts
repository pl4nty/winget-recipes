export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenSelena',
		repo: 'open-omni',
	},
	urls: [
		'https://github.com/OpenSelena/open-omni/releases/download/v{version}/open-omni-windows-x64.zip',
	],
});
