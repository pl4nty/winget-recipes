function fFmpeg(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'GyanD',
			repo: 'codexffmpeg',
		},
		urls: [
			`https://github.com/GyanD/codexffmpeg/releases/download/{version}/ffmpeg-{version}-full_build${file}.zip`,
		],
	});
}

export default {
	'Gyan.FFmpeg': fFmpeg(''),
	'Gyan.FFmpeg.Shared': fFmpeg('-shared'),
};
