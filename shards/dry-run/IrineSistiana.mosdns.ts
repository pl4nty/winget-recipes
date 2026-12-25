export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IrineSistiana',
		repo: 'mosdns',
	},
	urls: [
		'https://github.com/IrineSistiana/mosdns/releases/download/v{version}/mosdns-windows-amd64.zip',
	],
});
