export default {
	'NicheAppLab.T-CodeIME': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'NicheAppLab',
			repo: 'T-Code-IME-for-Win',
			tagRegex: /^(?=\d+(\.\d+)+$)/,
		},
		urls: [
			'https://github.com/NicheAppLab/T-Code-IME-for-Win/releases/download/{version}/NicheAppLab.TCodeIME_{version}_x86.exe',
			'https://github.com/NicheAppLab/T-Code-IME-for-Win/releases/download/{version}/NicheAppLab.TCodeIME_{version}_x64.exe',
			'https://github.com/NicheAppLab/T-Code-IME-for-Win/releases/download/{version}/NicheAppLab.TCodeIME_{version}_arm64.exe',
		],
	}),
	'NicheAppLab.T-CodeIME-JRE': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'NicheAppLab',
			repo: 'T-Code-IME-for-Win',
		},
		urls: [
			'https://github.com/NicheAppLab/T-Code-IME-for-Win/releases/download/{version}/NicheAppLab.TCodeIME_{version}_x64_jre.exe',
		],
	}),
};
