function nexaBeep(file: string, extension: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SosomLab',
			repo: 'nexa-beep',
		},
		urls: [
			`https://github.com/SosomLab/nexa-beep/releases/download/v{version}/nexa-beep-{version}-windows-x64-${file}.${extension}`,
			`https://github.com/SosomLab/nexa-beep/releases/download/v{version}/nexa-beep-{version}-windows-arm64-${file}.${extension}`,
		],
	});
}

export default {
	'SosomLab.NexaBeep': nexaBeep('setup', 'exe'),
	'SosomLab.NexaBeep.Portable': nexaBeep('portable', 'zip'),
};
