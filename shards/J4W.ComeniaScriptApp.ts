export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://comeniascriptapp.cz/cs/interaktivni-tabule/instalace',
		regex: /ComeniaScriptAppSetup-(?<version>\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://comeniascriptapp.cz/public/downloads/ComeniaScriptAppSetup-{version}.exe'],
});
