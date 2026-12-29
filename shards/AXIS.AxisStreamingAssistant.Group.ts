function axisStreamingAssistant(arch: string, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: `https://www.axis.com/ftp/pub_soft/cam_srv/asa/${arch}/latest/relnote.txt`,
			regex: /Software version:\s+(\d+(?:\.\d+)+)/i,
		},
		version: '{version}.0',
		urls: [`https://www.axis.com/ftp/pub_soft/cam_srv/asa/${arch}/latest/${file}.msi`],
		releaseNotes: {
			releaseNotesUrl: `https://www.axis.com/ftp/pub_soft/cam_srv/asa/${arch}/latest/relnote.txt`,
		},
	});
}

export default {
	'AXIS.AxisStreamingAssistant.x64': axisStreamingAssistant(
		'x64',
		'AxisStreamingAssistantSetupX64',
	),
	'AXIS.AxisStreamingAssistant.x86': axisStreamingAssistant('x86', 'AxisStreamingAssistantSetup'),
};
