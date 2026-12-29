export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://app.kabeen.io/download/packages/server/latest/kabeen-server-agent-x86_64.msi'],
});
