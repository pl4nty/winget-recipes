export default defineShard({
	strategy: 'page-match',
	version: ({ version }) => `v${version}`,
	pageMatch: {
		url: 'https://www.esbconsult.com/esbcalc/esbprogcalcpro.htm',
		regex: /;\s*Pro\s*Trial\s*v(\d+\.\d+\.\d+)/i,
	},
	urls: ['https://www.esbconsult.com/esbprogcalcpro.zip'],
});
