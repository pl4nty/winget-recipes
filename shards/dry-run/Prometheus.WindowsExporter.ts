export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'prometheus-community',
		repo: 'windows_exporter',
	},
	urls: [
		'https://github.com/prometheus-community/windows_exporter/releases/download/v{version}/windows_exporter-{version}-amd64.exe',
		'https://github.com/prometheus-community/windows_exporter/releases/download/v{version}/windows_exporter-{version}-arm64.exe',
		'https://github.com/prometheus-community/windows_exporter/releases/download/v{version}/windows_exporter-{version}-amd64.msi',
		'https://github.com/prometheus-community/windows_exporter/releases/download/v{version}/windows_exporter-{version}-arm64.msi',
	],
});
