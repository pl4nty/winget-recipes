export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nginx',
		repo: 'nginx-prometheus-exporter',
	},
	urls: [
		'https://github.com/nginx/nginx-prometheus-exporter/releases/download/v{version}/nginx-prometheus-exporter_{version}_windows_amd64.zip',
		'https://github.com/nginx/nginx-prometheus-exporter/releases/download/v{version}/nginx-prometheus-exporter_{version}_windows_386.zip',
		'https://github.com/nginx/nginx-prometheus-exporter/releases/download/v{version}/nginx-prometheus-exporter_{version}_windows_arm64.zip',
	],
});
