function nitrocid(tagRegex: RegExp) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Aptivi',
			repo: 'Nitrocid',
			method: 'api-sort',
			tagRegex,
		},
		urls: [
			'https://github.com/Aptivi/Nitrocid/releases/download/{github.rawTag}/nitrocid-win-arm64-installer.exe',
			'https://github.com/Aptivi/Nitrocid/releases/download/{github.rawTag}/nitrocid-win-x64-installer.exe',
		],
	});
}

export default {
	'Aptivi.Nitrocid.0.1.0.x': nitrocid(/^v(?=0\.1\.0\.\d+$)/),
	'Aptivi.Nitrocid.0.2.0.x': nitrocid(/^v(?=0\.2\.0\.\d+$)/),
	'Aptivi.Nitrocid.0.2.1.x': nitrocid(/^v(?=0\.2\.1\.\d+$)/),
};
