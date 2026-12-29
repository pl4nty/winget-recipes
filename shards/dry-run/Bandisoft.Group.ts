function bandi(page: string, setup: string, setupAll: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.bandisoft.com/${page}/history/`,
			regex: /class="cell1">v(\d+(?:\.\d+)+)</i,
		},
		urls: [
			`https://bandisoft.app/${setup}-X64.EXE`,
			{
				url: `https://bandisoft.app/${setupAll}.EXE`,
				overrides: {
					Architecture: 'arm64',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: `https://www.bandisoft.com/${page}/history/`,
		},
	});
}

export default {
	'Bandisoft.BandiView': bandi(
		'bandiview',
		'bandiview/BANDIVIEW-SETUP',
		'bandiview/BANDIVIEW-SETUP-ALL',
	),
	'Bandisoft.Bandizip': bandi(
		'bandizip',
		'bandizip/BANDIZIP-SETUP-STD',
		'bandizip/BANDIZIP-SETUP-STD-A64',
	),
};
