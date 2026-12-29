export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://downloads.nomachine.com/download/?id=35&platform=windows',
		regex:
			/(?<build>[\d._]+)\/Windows\/nomachine-enterprise-cloud-server_(?<version>\d+(?:\.\d+)+)_1_x86\.exe/i,
	},
	urls: [
		'https://web9001.nomachine.com/download/{captures.build}/Windows/nomachine-enterprise-cloud-server_{version}_1_x86.exe',
		'https://web9001.nomachine.com/download/{captures.build}/Windows/nomachine-enterprise-cloud-server_{version}_1_x64.exe',
	],
});
