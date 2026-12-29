function uefi(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'LongSoft',
			repo: 'UEFITool',
			tagRegex: /^A/,
			method: 'api-list',
			kind: 'all',
		},
		version: '{version}-alpha',
		urls: [
			`https://github.com/LongSoft/UEFITool/releases/download/{github.rawTag}/${file}_NE_{github.rawTag}_win32.zip`,
			`https://github.com/LongSoft/UEFITool/releases/download/{github.rawTag}/${file}_NE_{github.rawTag}_win64.zip`,
		],
	});
}

export default {
	'LongSoft.UEFIExtract': uefi('UEFIExtract'),
	'LongSoft.UEFIFind': uefi('UEFIFind'),
	'LongSoft.UEFITool': uefi('UEFITool'),
};
