export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zihao-liu-qs',
		repo: 'treekei',
	},
	urls: [
		'https://github.com/zihao-liu-qs/treekei/releases/download/v{version}/treekei_{version}_windows_amd64.zip',
	],
});
