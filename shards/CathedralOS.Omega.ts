export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CathedralOS',
		repo: 'Omega',
		method: 'api-list',
		kind: 'prerelease',
	},
	urls: [
		'https://github.com/CathedralOS/Omega/releases/download/v{version}/omega-{version}-x86_64-pc-windows-msvc.zip',
	],
});
