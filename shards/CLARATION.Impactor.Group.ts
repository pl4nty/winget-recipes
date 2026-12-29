export default {
	'CLARATION.Impactor.CLI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'claration',
			repo: 'impactor',
		},
		urls: [
			'https://github.com/claration/impactor/releases/download/{github.rawTag}/plumesign-windows-x86.exe',
			'https://github.com/claration/impactor/releases/download/{github.rawTag}/plumesign-windows-x86_64.exe',
			'https://github.com/claration/impactor/releases/download/{github.rawTag}/plumesign-windows-arm64.exe',
		],
	}),
	'CLARATION.Impactor.GUI': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'claration',
			repo: 'impactor',
		},
		urls: [
			'https://github.com/claration/impactor/releases/download/v{version}/Impactor-windows-x86-setup.exe',
			'https://github.com/claration/impactor/releases/download/v{version}/Impactor-windows-x86_64-setup.exe',
			'https://github.com/claration/impactor/releases/download/v{version}/Impactor-windows-arm64-setup.exe',
		],
	}),
};
