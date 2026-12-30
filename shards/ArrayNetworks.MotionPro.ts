export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.arraynetworks.net/prx/001/http/supportportal.arraynetworks.net/downloads/downloads.html',
		regex:
			/pkg_(?<build>\d+(?:_\d+)+)\/MP_Windows_(?<client>\d+(?:\.\d+)+)\/MotionPro_Windows_\d+(?:\.\d+)+\.msi/,
	},
	version: '{captures.build|_|.}',
	urls: [
		'https://support.arraynetworks.net/prx/001/http/supportportal.arraynetworks.net/downloads/pkg_{captures.build}/MP_Windows_{captures.client}/MotionPro_Windows_{captures.client}.msi',
	],
});
