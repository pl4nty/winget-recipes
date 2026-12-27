export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jianghaisi',
		repo: 'lanjian',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/jianghaisi/lanjian/releases/download/v{version}/Lanjian-{version}-Setup-x64.exe',
	],
});
