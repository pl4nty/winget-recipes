export default {
	'Codice.PlasticSCM.CloudEdition': defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.plasticscm.com/download',
			regex: /Download Cloud Edition installer for version (\d+(?:\.\d+)+), Windows/i,
		},
		urls: [
			'https://d26z97tczqnlef.cloudfront.net/releases/{version}/plasticscm/windows/unity-vcs-{version}-win.exe',
		],
	}),
	'Codice.PlasticSCM.Enterprise': defineShard({
		strategy: 'json',
		json: {
			url: 'https://www.plasticscm.com/api/lastversion/after/10.0.0.0/for/cloud/windows',
			path: 'version',
		},
		urls: [
			{
				url: 'https://d26z97tczqnlef.cloudfront.net/releases/{version}/plasticscm/windows/unity-vcs-on-prem-full-{version}-win.exe',
				overrides: {
					Architecture: 'x86',
				},
			},
		],
		releaseNotes: {
			releaseNotesUrl: 'https://www.plasticscm.com/download/releasenotes/{version}',
		},
	}),
};
