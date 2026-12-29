function audioCodes(page: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://tools.audiocodes.com/install/${page}/info.txt`,
			regex: /(?:^|\n)VERSION (\d+(?:\.\d+)+)\s/i,
		},
		urls: [
			{
				url: `https://tools.audiocodes.com/install/${page}/${page}-setup.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'AudioCodes.INIViewerEditor': audioCodes('iniedit'),
	'AudioCodes.SyslogViewer': audioCodes('syslogViewer'),
};
