function espressif(file: string, extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'espressif',
			repo: 'idf-im-ui',
		},
		urls: [
			`https://github.com/espressif/idf-im-ui/releases/download/v{version}/eim-${file}-windows-x64.${extension}`,
		],
	});
}

export default {
	'Espressif.eim': espressif('gui', 'msi'),
	'Espressif.EIM-CLI': espressif('cli', 'exe'),
};
