function avx(name: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'RobRich999',
			repo: 'Chromium_Clang',
			method: 'api-list',
			perPage: 100,
			tagRegex: new RegExp(String.raw`-r\d+-win64-${name}$`),
		},
		urls: [
			'https://github.com/RobRich999/Chromium_Clang/releases/download/{github.rawTag}/mini_installer.exe',
		],
	});
}

export default {
	'RobRich999.Chromium_Clang.AVX': avx('avx'),
	'RobRich999.Chromium_Clang.AVX2': avx('avx2'),
	'RobRich999.Chromium_Clang.AVX512': avx('avx512'),
};
