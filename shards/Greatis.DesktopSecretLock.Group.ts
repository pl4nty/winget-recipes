function desktopSecretLock(file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://greatis.com/desktopsecretlock/news.htm',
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
			releaseNotesUrl: 'https://greatis.com/desktopsecretlock/news.htm',
		},
	});
}

export default {
	'Greatis.DesktopSecretLock.Premium': desktopSecretLock('desktopsecretlock_premium'),
	'Greatis.DesktopSecretLock.Standard': desktopSecretLock('desktopsecretlockw'),
};
