export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quangnv13',
		repo: 'nonstop-notify',
	},
	urls: [
		'https://github.com/quangnv13/nonstop-notify/releases/download/v{version}/nonstop-notify.exe',
	],
});
