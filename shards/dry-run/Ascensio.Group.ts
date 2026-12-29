function avs(file: string) {
	return defineShard({
		strategy: 'static',
		version: {
			source: 'product',
		},
		urls: [`https://downloads.avs4you.com/distributives/${file}.exe`],
	});
}

export default {
	'Ascensio.AVSAudioConverter': avs('AVSAudioConverter'),
	'Ascensio.AVSAudioEditor': avs('AVSAudioEditor'),
	'Ascensio.AVSImageConverter': avs('AVSImageConverter'),
	'Ascensio.AVSInstallPack': avs('AVSInstallPack'),
	'Ascensio.AVSMediaPlayer': avs('AVSMediaPlayer'),
	'Ascensio.AVSVideoConverter': avs('AVSVideoConverter'),
	'Ascensio.AVSVideoEditor': avs('AVSVideoEditor'),
	'Ascensio.AVSVideoReMaker': avs('AVSVideoReMaker'),
};
