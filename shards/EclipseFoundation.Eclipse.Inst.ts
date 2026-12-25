export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.eclipse.org/downloads/',
		regex: /\/oomph\/epp\/(?<version>\d{4}-\d{2})\/R\/eclipse-inst-jre-win64\./i,
	},
	version: '{version|-|.}',
	urls: [
		{
			url: 'https://download.eclipse.org/oomph/epp/{version}/R/eclipse-inst-jre-win64.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.eclipse.org/oomph/epp/{version}/R/eclipse-inst-jre-win-aarch64.zip',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
