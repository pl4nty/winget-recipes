export default {
	'EliWeitzman.ETT': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'eliweitzman',
			repo: 'EnterpriseTechTool',
		},
		urls: [
			'https://github.com/eliweitzman/EnterpriseTechTool/releases/download/{github.rawTag}/ETT.Installer.exe',
		],
	}),
	'EliWeitzman.ETT-Admin': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'eliweitzman',
			repo: 'EnterpriseTechTool',
		},
		urls: [
			'https://github.com/eliweitzman/EnterpriseTechTool/releases/download/{github.rawTag}/ETT.exe',
			'https://github.com/eliweitzman/EnterpriseTechTool/releases/download/{github.rawTag}/ETT.Installer.exe',
		],
	}),
};
