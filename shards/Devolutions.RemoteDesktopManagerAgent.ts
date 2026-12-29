export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/productinfo.htm',
		regex: /RDMAgentmsi\.Version=([\d.]+)/i,
	},
	urls: ['https://cdn.devolutions.net/download/Setup.RemoteDesktopManagerJump.{version}.msi'],
});
