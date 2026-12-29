export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://utyautoupdate.synology.com/getUpdate/SynologyImageAssistant?os=Windows&include_beta=false&version=2',
	},
});
