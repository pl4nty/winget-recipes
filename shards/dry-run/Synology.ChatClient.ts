export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://utyautoupdate.synology.com/getUpdate/ChatClient?os=windows&bits=64&include_beta=false',
	},
});
