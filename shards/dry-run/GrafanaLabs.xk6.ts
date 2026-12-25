export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'grafana',
		repo: 'xk6',
	},
	urls: [
		'https://github.com/grafana/xk6/releases/download/v{version}/xk6_{version}_windows_amd64.zip',
		'https://github.com/grafana/xk6/releases/download/v{version}/xk6_{version}_windows_arm64.zip',
	],
});
