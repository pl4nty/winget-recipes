export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Corsinvest',
		repo: 'cv4pve-metrics-exporter',
	},
	urls: [
		'https://github.com/Corsinvest/cv4pve-metrics-exporter/releases/download/{github.rawTag}/cv4pve-metrics-exporter.exe-win-x86.zip',
		'https://github.com/Corsinvest/cv4pve-metrics-exporter/releases/download/{github.rawTag}/cv4pve-metrics-exporter.exe-win-x64.zip',
		'https://github.com/Corsinvest/cv4pve-metrics-exporter/releases/download/{github.rawTag}/cv4pve-metrics-exporter.exe-win-arm64.zip',
	],
});
