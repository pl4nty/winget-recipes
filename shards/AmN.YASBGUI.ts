export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'amnweb',
		repo: 'yasb-gui',
	},
	urls: [
		'https://github.com/amnweb/yasb-gui/releases/download/{github.rawTag}/YASB.GUI_{version}_aarch64.zip',
		'https://github.com/amnweb/yasb-gui/releases/download/{github.rawTag}/YASB.GUI_{version}_wbnnev551gwxy.msixbundle',
		'https://github.com/amnweb/yasb-gui/releases/download/{github.rawTag}/YASB.GUI_{version}_x64.zip',
	],
});
