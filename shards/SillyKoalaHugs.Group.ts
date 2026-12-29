function sillyKoalaHugs(downloadId: string, name: string) {
	return defineShard({
		strategy: 'redirect-match',
		redirectMatch: {
			url: [`https://sillykoala.eu.org/?sdm_process_download=1&download_id=${downloadId}`],
			regex: new RegExp(
				String.raw`\/wp-content\/uploads\/(?<month>\d{4}\/\d{2})\/${name}-(?<version>\d+(?:\.\d+)+)\.exe$`,
				'i',
			),
		},
		urls: [
			{
				url: `https://sillykoala.eu.org/wp-content/uploads/{captures.month}/${name}-{version}.exe`,
				overrides: {
					Architecture: 'x64',
				},
			},
		],
	});
}

export default {
	'SillyKoalaHugs.BabySmash': sillyKoalaHugs('261', 'baby-smash-setup'),
	'SillyKoalaHugs.IdleEucalytus': sillyKoalaHugs('86', 'idle-eucalyptus-install'),
};
