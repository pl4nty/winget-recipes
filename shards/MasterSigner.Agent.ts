export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://get.mastersigner.app/version.json',
		path: 'agent.latest',
	},
	urls: ['https://get.mastersigner.app/agent/windows-amd64.exe'],
});
