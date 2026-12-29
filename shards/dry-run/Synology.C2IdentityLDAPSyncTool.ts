export default defineShard({
	strategy: 'json',
	version: {
		source: 'display',
	},
	json: {
		url: 'https://utyautoupdate.synology.com/getUpdate/C2IdentityLDAPSyncTool?os=windows&bits=64&include_beta=false',
		path: 'installer.url',
	},
	urls: ['installer.url'],
});
