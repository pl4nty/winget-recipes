export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://files.wildix.com/integrations/applications.json',
		path: 'applications.collaboration.win.version',
	},
	urls: ['https://files.wildix.com/integrations/win/collaboration/Collaboration-x64.msi'],
});
