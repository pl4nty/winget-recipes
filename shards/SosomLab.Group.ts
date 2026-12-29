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
	'SosomLab.NexaBeepd': defineShard({
		strategy: 'github-release',
		github: {
			owner: 'SosomLab',
			repo: 'nexa-beep',
			method: 'api-sort',
			tagRegex: /^beepd-v/,
			perPage: 100,
		},
		urls: [
			{
				url: 'https://github.com/SosomLab/nexa-beep/releases/download/{github.rawTag}/nexa-beepd-{version}-windows-x64.zip',
				overrides: {
					Architecture: 'x64',
				},
				nestedInstallerMatches: ['nexa-beepd.exe'],
			},
		],
	}),
};
