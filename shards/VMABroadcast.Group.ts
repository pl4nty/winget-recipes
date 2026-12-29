function vmaSpectrumAnalyser(regex: RegExp, architecture: 'neutral' | 'x86', name: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vma-broadcast.com/download/',
			regex,
		},
		urls: [
			{
				url: 'https://vma-broadcast.com/wp-content/uploads/{captures.path}',
				overrides: {
					Architecture: architecture,
				},
				nestedInstallerMatches: [`VMA ${name}.exe`],
			},
		],
	});
}

export default {
	'VMABroadcast.VMAEnigma2': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vma-broadcast.com/download/',
			regex:
				/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA Enigma2 Client - (?<version>\d{4}-\d{2}-\d{2})\.zip)/i,
		},
		urls: ['https://vma-broadcast.com/wp-content/uploads/{captures.path| |%20}'],
	}),
	'VMABroadcast.VMAMonitor': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vma-broadcast.com/download/',
			regex:
				/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA Monitor Setup - (?<version>\d{8})\.exe)/i,
		},
		urls: ['https://vma-broadcast.com/wp-content/uploads/{captures.path}'],
	}),
	'VMABroadcast.VMAMonitor.TBS6508': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://vma-broadcast.com/download/',
			regex:
				/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA Monitor Setup - (?<version>\d{8})\.exe)/i,
		},
		version: {
			source: 'product',
		},
		state: {
			source: 'value',
			value: '{version}',
		},
		urls: [
			{
				url: 'https://vma-broadcast.com/wp-content/uploads/{captures.path}',
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	}),
	'VMABroadcast.VMASpectrumAnalyser.Simple.SMANWTD6LTDZ': vmaSpectrumAnalyser(
		/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA-Simple-Spectrum-Analyzer-(?<version>\d{4}-\d{2}-\d{2})\.zip)/i,
		'neutral',
		'Simple Spectrum Analyser',
	),
	'VMABroadcast.VMASpectrumAnalyser.TinySA': vmaSpectrumAnalyser(
		/\/wp-content\/uploads\/(?<path>\d{4}\/\d{2}\/VMA-Spectrum-Analyser-for-TinySA-(?<version>\d{4}-\d{2}-\d{2})\.zip)/i,
		'x86',
		'Spectrum Analyser for TinySA',
	),
};
