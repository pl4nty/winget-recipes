export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenListTeam',
		repo: 'OpenList',
	},
	urls: [
		'https://github.com/OpenListTeam/OpenList/releases/download/v{version}/openlist-windows-386.zip',
		'https://github.com/OpenListTeam/OpenList/releases/download/v{version}/openlist-windows-amd64.zip',
		'https://github.com/OpenListTeam/OpenList/releases/download/v{version}/openlist-windows-arm64.zip',
	],
});
