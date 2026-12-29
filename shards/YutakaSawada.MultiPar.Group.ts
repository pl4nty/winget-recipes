export default {
	'YutakaSawada.MultiPar': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Yutaka-Sawada',
			repo: 'MultiPar',
			method: 'api-sort',
			assetRegex: /^MultiPar\d{3}_setup\.exe$/i,
		},
	}),
	'YutakaSawada.MultiPar.Beta': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Yutaka-Sawada',
			repo: 'MultiPar',
		},
		urls: [
			'https://github.com/Yutaka-Sawada/MultiPar/releases/download/v{version}/MultiPar{version|.|}_setup.exe',
		],
	}),
};
