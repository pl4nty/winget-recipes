export default {
	'WinDirStat.WinDirStat': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'windirstat',
			repo: 'windirstat',
			tagRegex: /release\/v/,
		},
		urls: [
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-x86.msi',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-x64.msi',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-arm64.msi',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_x64.msix',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_x86.msix',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_arm64.msix',
		],
	}),
	'WinDirStat.WinDirStat.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'windirstat',
			repo: 'windirstat',
			method: 'api-list',
			kind: 'all',
			tagRegex: /^beta\/v/,
		},
		version: '{version|/|.}',
		urls: [
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-x86.msi',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-x64.msi',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat-arm64.msi',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_x64.msix',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_x86.msix',
			'https://github.com/windirstat/windirstat/releases/download/{github.rawTag}/WinDirStat_arm64.msix',
		],
	}),
};
