function greatis(page: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://greatis.com/${page}/news.htm`,
			regex: /<h2 class="has-text-black">Version: (\d+(?:\.\d+)+) -/i,
		},
		urls: [
			{
				url: `https://www.greatissoftware.com/${file}.zip`,
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://greatis.com/${page}/news.htm`,
		},
	});
}

export default {
	'Greatis.BootRacer': greatis('bootracer', 'bootracer_free'),
	'Greatis.DesktopSecretLock.Premium': greatis('desktopsecretlock', 'desktopsecretlock_premium'),
	'Greatis.DesktopSecretLock.Standard': greatis('desktopsecretlock', 'desktopsecretlockw'),
};
