function voicevox(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'VOICEVOX',
			repo: 'voicevox',
		},
		urls: [
			`https://github.com/VOICEVOX/voicevox/releases/download/{version}/voicevox-windows-${file}-{version}.zip`,
		],
	});
}

export default {
	'HiroshibaKazuyuki.VOICEVOX': voicevox('directml'),
	'HiroshibaKazuyuki.VOICEVOX.CPU': voicevox('cpu'),
};
