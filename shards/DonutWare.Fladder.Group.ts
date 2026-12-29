export default {
	'DonutWare.Fladder': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'DonutWare',
			repo: 'Fladder',
		},
		urls: [
			'https://github.com/DonutWare/Fladder/releases/download/{github.rawTag}/Fladder-Windows-{version}-Setup.exe',
		],
	}),
	'DonutWare.Fladder.Nightly': defineShard({
		strategy: 'github-release',
		version: {
			source: 'product',
		},
		github: {
			owner: 'DonutWare',
			repo: 'Fladder',
			method: 'api-list',
			kind: 'prerelease',
			assetRegex: /^(?:Fladder\-Windows\-\d+\.\d+\.\d+\-nightly\-Setup\.exe)$/i,
		},
	}),
};
