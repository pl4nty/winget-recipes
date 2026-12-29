function mp3rg(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'M-Igashi',
			repo: 'mp3rgain',
		},
		urls: [
			`https://github.com/M-Igashi/mp3rgain/releases/download/v{version}/${file}-v{version}-windows-x86_64.zip`,
			`https://github.com/M-Igashi/mp3rgain/releases/download/v{version}/${file}-v{version}-windows-arm64.zip`,
		],
	});
}

export default {
	'M-Igashi.mp3rgain': mp3rg('mp3rgain'),
	'M-Igashi.mp3rgui': mp3rg('mp3rgui'),
};
