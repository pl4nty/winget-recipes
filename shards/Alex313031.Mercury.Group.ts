function mercury(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Alex313031',
			repo: 'Mercury',
			tagRegex: /^v?\./,
		},
		urls: [
			`https://github.com/Alex313031/Mercury/releases/download/{github.rawTag}/mercury_{version}_win64_${file}_installer.exe`,
		],
	});
}

export default {
	'Alex313031.Mercury': mercury('AVX'),
	'Alex313031.Mercury.AVX2': mercury('AVX2'),
};
