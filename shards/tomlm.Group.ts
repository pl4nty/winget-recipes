function electronOutlook(file: string) {
	return defineShard({
		strategy: 'github-release',
		version: '{version}.0',
		github: {
			owner: 'tomlm',
			repo: 'electron-outlook',
		},
		urls: [
			`https://github.com/tomlm/electron-outlook/releases/download/{github.rawTag}/Outlook.for.${file}.{version}.msi`,
		],
	});
}

export default {
	'tomlm.electron-outlook-365': electronOutlook('Office365'),
	'tomlm.electron-outlook-com': electronOutlook('Outlook.com'),
};
