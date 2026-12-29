export default {
	'Corsinvest.cv4pve.autosnap': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-autosnap',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-autosnap/releases/download/{github.rawTag}/cv4pve-autosnap.exe-win-arm64.zip',
			'https://github.com/Corsinvest/cv4pve-autosnap/releases/download/{github.rawTag}/cv4pve-autosnap.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-autosnap/releases/download/{github.rawTag}/cv4pve-autosnap.exe-win-x86.zip',
		],
	}),
	'Corsinvest.cv4pve.botgram': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-botgram',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-botgram/releases/download/{github.rawTag}/cv4pve-botgram.exe-win-arm64.zip',
			'https://github.com/Corsinvest/cv4pve-botgram/releases/download/{github.rawTag}/cv4pve-botgram.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-botgram/releases/download/{github.rawTag}/cv4pve-botgram.exe-win-x86.zip',
		],
	}),
	'Corsinvest.cv4pve.cli': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-cli',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-cli/releases/download/{github.rawTag}/cv4pve-cli.exe-win-x86.zip',
			'https://github.com/Corsinvest/cv4pve-cli/releases/download/{github.rawTag}/cv4pve-cli.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-cli/releases/download/{github.rawTag}/cv4pve-cli.exe-win-arm64.zip',
		],
	}),
	'Corsinvest.cv4pve.metrics-exporter': defineShard({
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
	}),
	'Corsinvest.cv4pve.nodeprotect': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-node-protect',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-node-protect/releases/download/{github.rawTag}/cv4pve-node-protect.exe-win-x86.zip',
			'https://github.com/Corsinvest/cv4pve-node-protect/releases/download/{github.rawTag}/cv4pve-node-protect.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-node-protect/releases/download/{github.rawTag}/cv4pve-node-protect.exe-win-arm64.zip',
		],
	}),
	'Corsinvest.cv4pve.pepper': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-pepper',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-pepper/releases/download/{github.rawTag}/cv4pve-pepper.exe-win-x86.zip',
			'https://github.com/Corsinvest/cv4pve-pepper/releases/download/{github.rawTag}/cv4pve-pepper.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-pepper/releases/download/{github.rawTag}/cv4pve-pepper.exe-win-arm64.zip',
		],
	}),
	'Corsinvest.cv4pve.report': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-report',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-report/releases/download/{github.rawTag}/cv4pve-report.exe-win-arm64.zip',
			'https://github.com/Corsinvest/cv4pve-report/releases/download/{github.rawTag}/cv4pve-report.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-report/releases/download/{github.rawTag}/cv4pve-report.exe-win-x86.zip',
		],
	}),
	'Corsinvest.cv4pve.vdi': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Corsinvest',
			repo: 'cv4pve-vdi',
		},
		urls: [
			'https://github.com/Corsinvest/cv4pve-vdi/releases/download/{github.rawTag}/cv4pve-vdi.exe-win-x86.zip',
			'https://github.com/Corsinvest/cv4pve-vdi/releases/download/{github.rawTag}/cv4pve-vdi.exe-win-x64.zip',
			'https://github.com/Corsinvest/cv4pve-vdi/releases/download/{github.rawTag}/cv4pve-vdi.exe-win-arm64.zip',
		],
	}),
};
