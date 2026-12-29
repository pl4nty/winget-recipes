function regRun(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'file',
		},
		urls: [
			{
				url: `https://greatissoftware.com/${file}.zip`,
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		state: {
			source: 'response-header',
			url: `https://greatissoftware.com/${file}.zip`,
			header: 'last-modified',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://greatis.com/security/news.htm',
		},
		replace: true,
	});
}

export default {
	'Greatis.RegRun.Gold': regRun('regrung'),
	'Greatis.RegRun.Platinum': regRun('regrunplat'),
	'Greatis.RegRun.Reanimator': defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [
			{
				url: 'https://www.greatissoftware.com/reanimator.zip',
				nestedInstallerMatches: ['ReanimatorStart.exe'],
			},
		],
		state: {
			source: 'response-header',
			url: 'https://www.greatissoftware.com/reanimator.zip',
			header: 'last-modified',
		},
		releaseNotes: {
			releaseNotesUrl: 'https://greatis.com/security/news.htm',
		},
		replace: true,
	}),
	'Greatis.RegRun.RegRunCK': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.greatis.com/security/download.htm',
			regex: /RegRunCK (\d+(?:\.\d+)+) \(/i,
		},
		urls: ['https://www.greatis.com/regrunck.exe'],
		replace: true,
	}),
	'Greatis.RegRun.Standard': regRun('regruns'),
};
